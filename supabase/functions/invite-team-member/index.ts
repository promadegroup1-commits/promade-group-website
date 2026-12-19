import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const cors={ 'Access-Control-Allow-Origin':'*', 'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods':'POST, OPTIONS' }
Deno.serve(async request=>{
 if(request.method==='OPTIONS')return new Response('ok',{headers:cors})
 const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}})
 try{
  const url=Deno.env.get('SUPABASE_URL')!,anon=Deno.env.get('SUPABASE_ANON_KEY')!,secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const token=request.headers.get('Authorization')?.replace(/^Bearer\s+/i,'');if(!token)return json({error:'Sign in is required.'},401)
  const scoped=createClient(url,anon,{global:{headers:{Authorization:`Bearer ${token}`}}})
  const {data:{user},error:authError}=await scoped.auth.getUser();if(authError||!user)return json({error:'Sign in is required.'},401)
  const {data:caller}=await scoped.from('team_members').select('role,active').eq('user_id',user.id).single()
  if(!caller?.active||!['owner','admin'].includes(caller.role))return json({error:'Administrator permission is required.'},403)
  const body=await request.json(),email=String(body.email??'').trim().toLowerCase(),full_name=String(body.full_name??'').trim()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!full_name||full_name.length>120||body.role!=='staff')return json({error:'Enter a valid email, name, and staff role.'},400)
  const admin=createClient(url,secret);const {data,error}=await admin.auth.admin.inviteUserByEmail(email,{data:{full_name}})
  if(error||!data.user)return json({error:error?.message??'Invitation could not be created.'},400)
  const {error:insertError}=await admin.from('team_members').upsert({user_id:data.user.id,email,full_name,role:'staff',active:true})
  if(insertError)return json({error:'The invite was sent, but team access could not be saved. Ask an owner to resolve it.'},500)
  return json({invited:true})
 }catch{return json({error:'Could not process the invitation.'},500)}
})
