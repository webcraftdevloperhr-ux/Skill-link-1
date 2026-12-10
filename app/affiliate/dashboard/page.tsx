import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Workspace } from "@/components/workspace";
export default async function AffiliateDashboard(){
 const supabase=await createClient();const {data,error}=await supabase.auth.getUser();if(error||!data.user)redirect("/login?next=%2Faffiliate%2Fdashboard");
 const name=typeof data.user.user_metadata?.display_name==="string"?data.user.user_metadata.display_name:"Partner";
 return <Workspace kind="Affiliate" title={`Your growth space, ${name.split(" ")[0]}.`} description="A focused workspace for sharing products responsibly, understanding referral activity and tracking eligible commissions." email={data.user.email||"Signed-in account"} notice="Affiliate tracking is not active yet. Referral links, click attribution, verified conversions, commission rules and withdrawals need a secure backend and administrator-approved partner status before figures can be shown." modules={[
 {title:"Affiliate overview",description:"Your partner status, referral activity and approved programme information.",status:"Setup pending"},
 {title:"Referral links",description:"Create trackable links for products that are approved for affiliate promotion.",status:"Not connected"},
 {title:"Clicks & conversions",description:"Review attributed visits and verified purchases with clear reporting.",status:"Not connected"},
 {title:"Commission history",description:"See commissions only after order verification and the applicable return window.",status:"Not connected"},
 {title:"Payout centre",description:"Review payout eligibility and submit requests under the published programme rules.",status:"Approval required"},
 {title:"Promotion resources",description:"Access approved product descriptions, creative assets and campaign guidance.",status:"Coming soon"}
 ]}/>;
}