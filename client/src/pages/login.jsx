import {
  Button,
  Card,
  Field,
  Heading,
  HStack,
  IconButton,
  Input,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { LuFileBox, LuMoon, LuSun } from "react-icons/lu";
import { useColorMode } from "../components/ui/color-mode";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/auth.context";
import { Toaster, toaster } from "../components/ui/toaster";

export default function LoginPage() {
  const { colorMode, toggleColorMode } = useColorMode();
  const navigate = useNavigate();
  const { loading, login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUsernameChange = (e) => setUsername(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (error) {
      toaster.create({ title: "Error logging in", type: "error" });
    }
  };

  return (
    <>
      <IconButton
        position="fixed"
        top="2"
        right="2"
        size="sm"
        variant="ghost"
        onClick={toggleColorMode}
      >
        {colorMode === "dark" ? <LuSun /> : <LuMoon />}
      </IconButton>
      <VStack
        w="100%"
        h="calc(100vh)"
        alignItems="center"
        justifyContent="center"
        gap="4"
      >
        <Toaster />
        <HStack>
          <LuFileBox />
          <Heading>MyDocs</Heading>
        </HStack>

        <Card.Root maxW="md" px="4">
          <Card.Header>
            <Card.Title>Login</Card.Title>
            <Card.Description>
              Enter your login information to proceed.
            </Card.Description>
          </Card.Header>
          <Card.Body>
            <Stack gap="4" w="full">
              <Field.Root>
                <Field.Label>Username</Field.Label>
                <Input type="text" onChange={handleUsernameChange} />
              </Field.Root>
              <Field.Root>
                <Field.Label>Password</Field.Label>
                <Input type="password" onChange={handlePasswordChange} />
              </Field.Root>
            </Stack>
          </Card.Body>
          <Card.Footer justifyContent="flex-end">
            <Button
              size="xs"
              variant="solid"
              onClick={handleSubmit}
              loading={loading}
            >
              Login
            </Button>
          </Card.Footer>
        </Card.Root>
      </VStack>
    </>
  );
}
