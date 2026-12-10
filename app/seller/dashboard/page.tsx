import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Workspace } from "@/components/workspace";
export default async function SellerDashboard(){
 const supabase=await createClient();const {data,error}=await supabase.auth.getUser();if(error||!data.user)redirect("/login?next=%2Fseller%2Fdashboard");
 const name=typeof data.user.user_metadata?.display_name==="string"?data.user.user_metadata.display_name:"Creator";
 return <Workspace kind="Seller" title={`Welcome to your creator space, ${name.split(" ")[0]}.`} description="Your home for publishing digital products, managing your storefront and understanding your creator activity." email={data.user.email||"Signed-in account"} notice="This seller workspace is the designed starting point. Seller verification, product publishing, order records, commission calculations and payouts must be connected to approved database workflows before they can operate." modules={[
 {title:"Store overview",description:"A clear view of your storefront status, product activity and creator milestones.",status:"Setup pending"},
 {title:"My products",description:"Prepare product listings, descriptions, preview images and secure digital files.",status:"Not connected"},
 {title:"Orders & customers",description:"Review paid orders and buyer delivery status once verified checkout is enabled.",status:"Not connected"},
 {title:"Earnings & commissions",description:"Understand eligible sales, platform fees and settlement calculations.",status:"Not connected"},
 {title:"Payout requests",description:"Submit payout requests after seller verification and payment-provider setup.",status:"Approval required"},
 {title:"Store profile",description:"Build your creator profile with a brand identity, biography and support details.",status:"Setup pending"}
 ]}/>;
}