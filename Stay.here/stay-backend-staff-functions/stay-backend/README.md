# Stay backend

Supabase project: Stay.here (mdsxorazbcqgimrxoqjc, eu-west-1)

## Functions (supabase/functions)
- join (v4, live): GET ?b=slug config, POST enrol. Rate limited, no duplicate cards.
- visit (v2, live): POST tag + secret + card_id. Per-business daily limit.
- status (v1, live): card progress for a reopened card.
- staff-login: NOT YET DEPLOYED. POST {business, pin} -> 12h signed token.
- staff-actions: NOT YET DEPLOYED. POST {token, action: lookup|visit|redeem}.
- staff (v2, live): OLD, broken, replace/remove after staff-login and staff-actions are live.

## Deploy
    supabase link --project-ref mdsxorazbcqgimrxoqjc
    supabase functions deploy staff-login --no-verify-jwt
    supabase functions deploy staff-actions --no-verify-jwt

## Migrations
Already applied in Supabase: stay_multi_tenant_security_foundation, stay_revoke_helper_function_rpc_access, stay_backend_fixes.
Run `supabase db pull` to bring them into supabase/migrations.

## Secrets
Never commit keys. Tag secrets and the service role key stay in Supabase.
