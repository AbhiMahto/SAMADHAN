import { useSignIn } from '@clerk/expo';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignIn() {

    // kuch hook use kr lete hai 
    const { signIn, errors, fetchStatus, } = useSignIn();





    // use router hook

    const router = useRouter();

    const isLoading = fetchStatus == 'fetching';


    //  use some state here-----------------------------

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");

    // user signed in tb 


    const onSignInPress = async () => {
        const { error } = await signIn.password({
            identifier: email,
            password,

        })

        if (error) {
            alert(error.message);
            return;
        }

        //  yaha check krenge 
        if (signIn.status == "complete") {
            await signIn.finalize({
                navigate: ({ session, decorateUrl }) => {
                    if (session?.currentTask) {
                        console.log(session?.currentTask);
                        return;

                    }
                    const url = decorateUrl("/");
                    router.replace(url as any);
                }
            })
        }
        else if (signIn.status === "needs_second_factor") {
            await signIn.mfa.sendPhoneCode()

        }
        else if (signIn.status === "needs_client_trust") {
            const emailCodeFactor = signIn.supportedSecondFactors.find(factor => factor.strategy === "email_code")
            if (emailCodeFactor) {
                await signIn.mfa.sendEmailCode();
            }
        }
        else {
            console.error("Sign-in attempt not complete: ", signIn);

        }



        // if (!error) await signIn.verifications.sendEmailCode();

    }

    // // verify wla `function onVerifyPress`

    const onVerifyPress = async () => {
        await signIn.mfa.verifyEmailCode({ code })
        if (signIn.status === "complete") {
            await signIn.finalize({
                navigate: ({ session, decorateUrl }) => {
                    if (session?.currentTask) {
                        console.log(session?.currentTask);
                        return;

                    }
                    const url = decorateUrl("/");
                    router.replace(url as any);
                }
            })
        }




    }






    // check krenge is verfication code send hui h ya nhi---------------
    if (signIn.status === "needs_client_trust") {
        return (
            <View className='flex-1 justify-center items-center px-6'>
                <Image source={require("../../assets/images/logo.png")} className='w-52 h-16 mb-4' resizeMode='contain' />
                <Text className='text-center text-2xl font-bold text-[#000]'>Verify you account{" "}</Text>

                <Text className='text-center text-lg text-gray-500 mb-6'> We sent a code to {email} </Text>


                <TextInput
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
                    placeholder="Enter verification code"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    value={code}
                    onChangeText={setCode}
                />
                {errors.fields.code && (
                    <Text className="text-red-500 mb-4">
                        {errors.fields.code.message}
                    </Text>
                )}
                <TouchableOpacity
                    onPress={onVerifyPress}
                    disabled={isLoading}
                    className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
                >
                    {isLoading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-base">Verify</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => signIn.mfa.sendEmailCode()} className="w-full py-4 rounded-xl items-center mb-4">
                    <Text className="text-blue-600 font-bold text-base">Resend Code</Text>
                </TouchableOpacity>






            </View>


        )
    }












    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}
            className="bg-white"
            keyboardShouldPersistTaps='handled'

        >
            <View className='flex-1 justify-center items-center px-6'>
                <Image source={require("../../assets/images/logo.png")} className='w-62 h-20 mb-1 mr-5' resizeMode='contain' />
                <Text className='text-center text-2xl font-bold text-[#000] mb-1'>Welcome Back To Samdhan</Text>

                <Text className='text-center text-lg text-gray-500 mb-6'> Sign in to continue </Text>

                <View className='w-full gap-3 mb-4'>



                    <TextInput className='w-full border border-gray-300 rounded-xl px-5 py-4 focus:border-secondary'
                        placeholder='Email Address'
                        placeholderTextColor={'#9CA3AF'}
                        autoCapitalize='none'
                        keyboardType='email-address'
                        value={email}
                        onChangeText={setEmail} />
                    {errors.fields.identifier && (
                        <Text className='text-red-500 mb-4'>{errors.fields.identifier.message}</Text>
                    )}


                    <TextInput className='w-full border border-gray-300 rounded-xl px-5 py-4 focus:border-secondary'
                        placeholder='Password'
                        placeholderTextColor={'#9CA3AF'}
                        autoCapitalize='none'
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword} />
                    {errors.fields.password && (
                        <Text className='text-red-500 mb-4'>{errors.fields.password.message}</Text>
                    )}




                    <TouchableOpacity
                        onPress={onSignInPress}
                        disabled={isLoading} className=' w-full bg-blue-600 rounded-xl px-6 py-4 items-center mb-4'>

                        {isLoading ? <ActivityIndicator color="#fff" /> :
                            <Text className='text-white text-lg font-semibold'>Sign in</Text>}
                    </TouchableOpacity>




                    <View className='flex-row justify-center items-center'>
                        <Text className='text-gray-500'>Don&apos;t have an account?</Text>
                        <Link href="/sign-up"><Text className='text-blue-600 mx-2 font-bold'>Sign up</Text></Link>


                    </View>




                </View>
                <View nativeID='clerk-captcha' />

            </View>
        </ScrollView>
    )
}


