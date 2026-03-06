#!/bin/bash
vercel env rm META_APP_ID production -y || true
vercel env rm META_APP_ID preview -y || true
vercel env rm META_APP_ID development -y || true

vercel env rm META_APP_SECRET production -y || true
vercel env rm META_APP_SECRET preview -y || true
vercel env rm META_APP_SECRET development -y || true

vercel env rm NEXTAUTH_SECRET production -y || true
vercel env rm NEXTAUTH_SECRET preview -y || true
vercel env rm NEXTAUTH_SECRET development -y || true

vercel env rm NEXTAUTH_URL production -y || true
vercel env rm NEXTAUTH_URL preview -y || true
vercel env rm NEXTAUTH_URL development -y || true

vercel env rm NEXT_PUBLIC_URL production -y || true
vercel env rm NEXT_PUBLIC_URL preview -y || true
vercel env rm NEXT_PUBLIC_URL development -y || true

vercel env rm INSTAGRAM_ACCESS_TOKEN production -y || true
vercel env rm INSTAGRAM_ACCESS_TOKEN preview -y || true
vercel env rm INSTAGRAM_ACCESS_TOKEN development -y || true

printf '734c33b9d862c8282c2d2989f3f6fcd0' | vercel env add META_APP_SECRET production
printf '734c33b9d862c8282c2d2989f3f6fcd0' | vercel env add META_APP_SECRET preview
printf '734c33b9d862c8282c2d2989f3f6fcd0' | vercel env add META_APP_SECRET development

printf '1582093546384968' | vercel env add META_APP_ID production
printf '1582093546384968' | vercel env add META_APP_ID preview
printf '1582093546384968' | vercel env add META_APP_ID development

printf 'autodm_super_secret_2024' | vercel env add NEXTAUTH_SECRET production
printf 'autodm_super_secret_2024' | vercel env add NEXTAUTH_SECRET preview
printf 'autodm_super_secret_2024' | vercel env add NEXTAUTH_SECRET development

printf 'https://insta-autodm.vercel.app' | vercel env add NEXTAUTH_URL production
printf 'https://insta-autodm.vercel.app' | vercel env add NEXTAUTH_URL preview
printf 'https://insta-autodm.vercel.app' | vercel env add NEXTAUTH_URL development

printf 'https://insta-autodm.vercel.app' | vercel env add NEXT_PUBLIC_URL production
printf 'https://insta-autodm.vercel.app' | vercel env add NEXT_PUBLIC_URL preview
printf 'https://insta-autodm.vercel.app' | vercel env add NEXT_PUBLIC_URL development

printf 'IGAAWe59vVbkhBZAFlnTjRRaE0wRUNDWWtHbGtaTThRanNoTWg1NWJJU3p1a2E5dENwQ2NPZAWliVzJaal9WUUpPLUxDQnNxb0IxMEJvOEJpUTRJWlVhaktWX3JNWHctQ0R6TW8xbTAtdDlxMjdwTy1VbEx3TjNraDVmX21HVmVuZAwZDZD' | vercel env add INSTAGRAM_ACCESS_TOKEN production
printf 'IGAAWe59vVbkhBZAFlnTjRRaE0wRUNDWWtHbGtaTThRanNoTWg1NWJJU3p1a2E5dENwQ2NPZAWliVzJaal9WUUpPLUxDQnNxb0IxMEJvOEJpUTRJWlVhaktWX3JNWHctQ0R6TW8xbTAtdDlxMjdwTy1VbEx3TjNraDVmX21HVmVuZAwZDZD' | vercel env add INSTAGRAM_ACCESS_TOKEN preview
printf 'IGAAWe59vVbkhBZAFlnTjRRaE0wRUNDWWtHbGtaTThRanNoTWg1NWJJU3p1a2E5dENwQ2NPZAWliVzJaal9WUUpPLUxDQnNxb0IxMEJvOEJpUTRJWlVhaktWX3JNWHctQ0R6TW8xbTAtdDlxMjdwTy1VbEx3TjNraDVmX21HVmVuZAwZDZD' | vercel env add INSTAGRAM_ACCESS_TOKEN development

vercel --prod
