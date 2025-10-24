import { useEffect, useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  useToast,
  Center,
} from "@chakra-ui/react";
import { supabase } from "../supabase/client";
import { useNavigate } from "react-router-dom";

export function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(""); // OTP input
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false); // track if OTP was sent
  const toast = useToast();

  const navigate = useNavigate();

  useEffect(() => {
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        navigate("/admin/dashboard");
      }
    }

    checkUser();

    const { data: subscription } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") {
        navigate("/admin/dashboard");
      }
    });

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/admin/dashboard`,
      },
    });

    if (error) {
      toast({
        title: "Error sending sign in code, double check your email",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } else {
      toast({
        title: "Sign in code sent!",
        description: "Check your email for the code",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      setOtpSent(true);
    }

    setLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    if (error || !data.session) {
      toast({
        title: "Invalid code",
        description: error?.message || "Please try again",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } else {
      window.location.href = "/admin/dashboard";
    }

    setLoading(false);
  };

  return (
    <Center minH="100vh" bg="gray.50" px={4}>
      <Box
        bg="white"
        p={8}
        rounded="xl"
        shadow="xl"
        w="full"
        maxW="sm"
        textAlign="center"
      >
        <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
          <VStack spacing={4}>
            <FormControl id="email" isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isDisabled={otpSent}
              />
            </FormControl>

            {otpSent && (
              <FormControl id="otp" isRequired>
                <FormLabel>Password</FormLabel>
                <Input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-digit code"
                />
              </FormControl>
            )}

            <Button
              type="submit"
              colorScheme="blue"
              w="full"
              isLoading={loading}
            >
              Log in
            </Button>
          </VStack>
        </form>
      </Box>
    </Center>
  );
}
