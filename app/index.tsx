import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {

  // hook banayege

  const { isSignedIn, isLoaded } = useAuth();


  // check krenge isLoaded h ya nhi 
  if (!isLoaded) return null;

  // user login h ya nhi --------------------->>> redirect krdenge (root) based on auth state 

  if (isSignedIn) return <Redirect href={"/(root)/(tabs)"} />

  return <Redirect href="/sign-in" />;





  // return <Redirect href={"/(root)/(tabs)"} />;
}