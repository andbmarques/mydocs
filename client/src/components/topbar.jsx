import {
  Avatar,
  Box,
  Button,
  Dialog,
  FileUpload,
  Heading,
  HStack,
  Icon,
  IconButton,
  Menu,
  Portal,
  Text,
  useFileUpload,
} from "@chakra-ui/react";
import { LuArrowUp, LuFileBox, LuMoon, LuSun, LuUpload } from "react-icons/lu";
import { useColorMode } from "../components/ui/color-mode";
import { useAuth } from "../context/auth.context";
import api from "../services/api";
import { toaster, Toaster } from "./ui/toaster";

export default function Topbar({ setIsUploadLoading, openUpload, setOpenUpload }) {
  const { colorMode, toggleColorMode } = useColorMode();
  const { user, logout } = useAuth();

  const fileUpload = useFileUpload({
    maxFiles: 5,
    accept: [
      "image/*",
      "application/pdf",
      "application/msword",
      "application/json",
      "application/rtf",
      "application/vnd.microsoft.portable-executable",
      "application/vnd.ms-excel",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/x-7z-compressed",
      "application/x-rar",
      "application/x-tar",
      "application/xml",
      "application/zip",
    ],
  });

  const handleSubmit = async (e) => {
    setIsUploadLoading(true);
    e.preventDefault();

    const selectedFiles = fileUpload.acceptedFiles.map((file) => file);

    selectedFiles.forEach(async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      try {
        await api.post("/file/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        setOpenUpload(false);
        setIsUploadLoading(false);
      } catch (error) {
        toaster.create({
          title: "Error uploading file",
          description: error.message,
          type: "error",
        });
      }
    });

    fileUpload.clearFiles();

    toaster.create({
      title: "Success!",
      description: "Files sent successfully.",
      type: "success",
    });
  };

  return (
    <HStack
      w="100%"
      borderBottom="2px solid"
      borderColor={colorMode === "dark" ? "gray.800" : "gray.300"}
      py="4"
      px="8"
      justifyContent="space-between"
    >
      <Toaster />
      <HStack>
        <HStack>
          <LuFileBox />
          <Heading>MyDocs</Heading>
        </HStack>
        <Text
          fontSize="xs"
          color={colorMode === "dark" ? "gray.700" : "gray.400"}
        >
          v1.0
        </Text>
      </HStack>
      <HStack>
        <Dialog.Root
          lazyMount
          open={openUpload}
          onOpenChange={(e) => setOpenUpload(e.open)}
          placement="center"
          motionPreset="slide-in-top"
        >
          <Dialog.Trigger asChild>
            <Button colorPalette="blue" variant="outline" size="xs">
              <LuArrowUp /> Upload
            </Button>
          </Dialog.Trigger>
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Header>
                  <Heading>Upload Files</Heading>
                </Dialog.Header>
                <Dialog.Body w="100%">
                  <FileUpload.RootProvider
                    w="100%"
                    maxW="xl"
                    value={fileUpload}
                  >
                    <FileUpload.HiddenInput />
                    <FileUpload.Dropzone w="100%">
                      <Icon size="md">
                        <LuUpload />
                      </Icon>
                      <FileUpload.DropzoneContent>
                        <Box>Drag and drop files here</Box>
                        <Box color="fg.muted">
                          .pdf, .jpg, .zip... {"(5 files max.)"}
                        </Box>
                      </FileUpload.DropzoneContent>
                    </FileUpload.Dropzone>
                    <FileUpload.List />
                  </FileUpload.RootProvider>
                </Dialog.Body>
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </Dialog.ActionTrigger>
                  <Button onClick={handleSubmit}>Upload</Button>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
        <IconButton size="sm" variant="ghost" onClick={toggleColorMode}>
          {colorMode === "dark" ? <LuSun /> : <LuMoon />}
        </IconButton>
        <Menu.Root>
          <Menu.Trigger rounded="full" focusRing="none">
            <Avatar.Root size="xs" colorPalette="blue">
              <Avatar.Fallback name={user.username} />
            </Avatar.Root>
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.ItemGroup>
                  <Menu.Item value="users">Users</Menu.Item>
                  <Menu.Item value="settings">Settings</Menu.Item>
                </Menu.ItemGroup>
                <Menu.Separator />
                <Menu.ItemGroup>
                  <Menu.Item onClick={logout} value="logout">Logout</Menu.Item>
                </Menu.ItemGroup>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </HStack>
    </HStack>
  );
}
