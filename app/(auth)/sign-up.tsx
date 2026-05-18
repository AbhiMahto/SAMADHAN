import { useAuth, useSignUp } from '@clerk/expo';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignUp() {

    // kuch hook use kr lete hai 
    const { signUp, errors, fetchStatus, } = useSignUp();

    const { isSignedIn } = useAuth();



    // use router hook

    const router = useRouter();

    const isLoading = fetchStatus == 'fetching';


    //  use some state here-----------------------------
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");

    // user signed in tb 
    if (signUp?.status === "complete" || isSignedIn) {
        return null;
    }

    const onSignUpPress = async () => {
        const { error } = await signUp.password({
            emailAddress: email,
            password,
            firstName,
            lastName

        })

        if (error) {
            alert(error.message);
            return;
        }


        if (!error) await signUp.verifications.sendEmailCode();

    }

    // verify wla `function onVerifyPress`

    const onVerifyPress = async () => {
        await signUp.verifications.verifyEmailCode({
            code,
        })

        if (signUp.status === "complete") {
            await signUp.finalize({
                navigate: ({ decorateUrl }) => {
                    const url = decorateUrl("/");
                    router.replace(url as any);
                }
            })
        }




    }






    // check krenge is verfication code send hui h ya nhi---------------
    if (
        signUp.status === 'missing_requirements' && signUp.unverifiedFields.includes("email_address") &&
        signUp.missingFields.length === 0
    ) {
        return (<View className='flex-1 justify-center items-center px-6'>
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

            <TouchableOpacity onPress={() => signUp.verifications.sendEmailCode()} className="w-full py-4 rounded-xl items-center mb-4">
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
                <Text className='text-center text-2xl font-bold text-[#000] mb-1'>Welcome to Samdhan</Text>

                <Text className='text-center text-lg text-gray-500 mb-6'> Find all your solution in one app </Text>

                <View className='w-full gap-3 mb-4'>
                    <TextInput className='w-full border border-gray-300 rounded-xl px-5 py-4 focus:border-secondary'
                        placeholder='First Name'
                        placeholderTextColor={'#9CA3AF'}
                        autoCapitalize={'words'}
                        value={firstName}
                        onChangeText={setFirstName}
                    />
                    <TextInput className='w-full border border-gray-300 rounded-xl px-5 py-4 focus:border-secondary'
                        placeholder='Last Name'
                        placeholderTextColor={'#9CA3AF'}
                        autoCapitalize='words'
                        value={lastName}
                        onChangeText={setLastName} />



                    <TextInput className='w-full border border-gray-300 rounded-xl px-5 py-4 focus:border-secondary'
                        placeholder='Email Address'
                        placeholderTextColor={'#9CA3AF'}
                        autoCapitalize='none'
                        keyboardType='email-address'
                        value={email}
                        onChangeText={setEmail} />
                    {errors.fields.emailAddress && (
                        <Text className='text-red-500 mb-4'>{errors.fields.emailAddress.message}</Text>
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




                    <TouchableOpacity onPress={onSignUpPress}
                        disabled={isLoading} className=' w-full bg-blue-600 rounded-xl px-6 py-4 items-center mb-4'>

                        {isLoading ? <ActivityIndicator color="#fff" /> :
                            <Text className='text-white text-lg font-semibold'>Sign up</Text>}
                    </TouchableOpacity>




                    <View className='flex-row justify-center items-center'>
                        <Text className='text-gray-500'>Already have account? </Text>
                        <Link href="/sign-in"><Text className='text-blue-600 mx-2 font-bold'>Sign in</Text></Link>


                    </View>




                </View>
                <View nativeID='clerk-captcha' />

            </View>
        </ScrollView>
    )
}


