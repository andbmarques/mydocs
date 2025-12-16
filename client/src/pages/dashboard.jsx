import { useEffect, useState } from "react";

import {
  ActionBar,
  Button,
  Checkbox,
  Dialog,
  DownloadTrigger,
  FormatByte,
  Heading,
  HStack,
  IconButton,
  Image,
  Portal,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Toaster, toaster } from "../components/ui/toaster";
import api from "../services/api";
import {
  LuArrowDown,
  LuArrowUp,
  LuFile,
  LuFileBox,
  LuFolder,
  LuTrash,
} from "react-icons/lu";
import Topbar from "../components/topbar";
import downloadBase64File from "../utils/downloadBase64File";

export default function DashboardPage() {
  const [filesList, setFilesList] = useState([]);
  const [selection, setSelection] = useState([]);
  const [isUploadLoading, setIsUploadLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openUpload, setOpenUpload] = useState(false);

  const hasSelection = selection.length > 0;
  const inderterminate =
    selection.length > 0 && selection.length < filesList.length;

  const FilesList = () => {
    return (
      <>
        {filesList && filesList.length > 0 ? (
          filesList
            .sort((a, b) => a.createdAt < b.createdAt && 1)
            .map((file, index) => {
              return (
                <Table.Row
                  key={index}
                  data-selected={selection.includes(file.id) ? "" : undefined}
                >
                  <Table.Cell w="10%" fontSize={["2xs", "xs", "sm"]}>
                    <Checkbox.Root
                      size="sm"
                      checked={selection.includes(file.id)}
                      onCheckedChange={(changes) => {
                        setSelection((prev) =>
                          changes.checked
                            ? [...prev, file.id]
                            : selection.filter((id) => id !== file.id),
                        );
                      }}
                    >
                      <Checkbox.HiddenInput />
                      <Checkbox.Control />
                    </Checkbox.Root>
                  </Table.Cell>
                  <Table.Cell fontSize={["2xs", "xs", "sm"]}>
                    {file.originalName.split(".")[0]}
                  </Table.Cell>
                  <Table.Cell fontSize={["2xs", "xs", "sm"]}>
                    <HStack>
                      <LuFile /> {file.mimeType.split("/")[1].toUpperCase()}
                    </HStack>
                  </Table.Cell>
                  <Table.Cell fontSize={["2xs", "xs", "sm"]}>
                    <FormatByte value={file.size} />
                  </Table.Cell>
                  <Table.Cell fontSize={["2xs", "xs", "sm"]}>
                    {new Date(file.createdAt).toLocaleString()}
                  </Table.Cell>
                  <Table.Cell>{file.user.username}</Table.Cell>
                  <Table.Cell>
                    <DownloadTrigger
                      asChild
                      fileName={file.originalName}
                      mimeType={file.mimeType}
                      data={file.file}
                    >
                      <IconButton variant="ghost" size="2xs" onClick={(e) => {
                        e.preventDefault(); handleDownload(file.id)}}>
                        <LuArrowDown />
                      </IconButton>
                    </DownloadTrigger>
                    <IconButton
                      colorPalette="red"
                      variant="ghost"
                      size="2xs"
                      onClick={(e) => deleteInterceptor(e, file.id)}
                    >
                      <LuTrash />
                    </IconButton>
                  </Table.Cell>
                </Table.Row>
              );
            })
        ) : (
          <Table.Row>
            <Table.Cell colSpan="6">No files</Table.Cell>
          </Table.Row>
        )}
      </>
    );
  };

  const handleGetFiles = async () => {
    try {
      const response = await api.get("/file/");
      const data = await response.data;

      if (response.status !== 200) {
        toaster.create({
          title: "Error searching for files.",
          description: data.msg,
          type: "error",
        });
      }

      if (response.status === 200 && data) setFilesList(data);
    } catch (error) {
      toaster.create({
        title: error.response.data.status,
        description: error.response.data.msg,
        type: "error",
      });
    }
  };

  useEffect(() => {
    handleGetFiles();
  }, [isUploadLoading, isDeleteLoading]);

  const deleteInterceptor = (e, id) => {
    e.preventDefault();
    setOpenDeleteDialog(true);
    if (typeof id === "string") setSelection([id]);
  };

  const handleDeleteFile = async (fileId) => {
    setOpenDeleteDialog(false);

    try {
      setIsDeleteLoading(true);
      const response = await api.delete(`/file/${fileId}`);

      if (response.status === 200) {
        setFilesList((prevFiles) =>
          prevFiles.filter((file) => file.id !== fileId),
        );
        toaster.create({
          title: "File successfully deleted.",
          type: "success",
        });
      } else {
        toaster.create({ title: "Error deleting file", type: "error" });
      }
    } finally {
      setIsDeleteLoading(false);
    }
  };

  const handleDownload = async (fileId) => {
    try {
      const response = await api.get(`/file/${fileId}`);
      const data = await response.data;

      if (response.status === 200 && data) {
        downloadBase64File(data.file.file, data.file.originalName, data.file.mimeType);
      }
    } catch (error) {
      toaster.create({
        title: "Erro ao baixar arquivo",
        description: "Algo deu errado ao baixar o arquivo.",
        type: "error",
      });
    }
  }

  const handleMultipleDownload = async (e) => {
    e.preventDefault();
    try {
      selection.forEach(item => {
        handleDownload(item)
      })
      
    } catch (error) {
      toaster.create({
        title: "Erro ao baixar arquivo",
        description: "Algo deu errado ao baixar o arquivo.",
        type: "error",
      });
    }
  }

  return (
    <VStack w="100%">
      <Toaster />
      <Topbar setIsUploadLoading={setIsUploadLoading} openUpload={openUpload} setOpenUpload={setOpenUpload} />
      <VStack w="100%" p="8" gap="4">
        <HStack w="100%">
          <LuFolder />
          <Heading fontWeight="medium" size="md">
            {" "}
            My Files:
          </Heading>
        </HStack>
        <VStack w="100%" maxW="container.md" mx="auto">
          {filesList.length > 0 ? (
            <Table.Root variant="outline" size="sm">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader w="10%">
                    <Checkbox.Root
                      size="sm"
                      checked={inderterminate ? "indeterminate" : hasSelection}
                      onCheckedChange={(changes) => {
                        setSelection(
                          changes.checked
                            ? filesList.map((file) => file.id)
                            : [],
                        );
                      }}
                    >
                      <Checkbox.HiddenInput />
                      <Checkbox.Control />
                    </Checkbox.Root>
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Name
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Type
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Size
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Uploaded at
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Uploaded by
                  </Table.ColumnHeader>
                  <Table.ColumnHeader fontSize={["2xs", "xs", "sm"]}>
                    Actions
                  </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                <FilesList />
              </Table.Body>
            </Table.Root>
          ) : (
            <HStack gap="8">
              <Image src="/undraw_upload_cucu.svg" height="350px" />
              <VStack alignItems="start" gap="8">
                <Heading size="2xl">No files yet.</Heading>
                <Text>Start uploading your files now!</Text>
                <Button variant="solid" colorPalette="blue" onClick={() => setOpenUpload(true)}>
                  <LuArrowUp /> Upload a file
                </Button>
              </VStack>
            </HStack>
          )}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  <ActionBar.SelectionTrigger>
                    {selection.length} selected
                  </ActionBar.SelectionTrigger>
                  <ActionBar.Separator />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => deleteInterceptor(e, selection)}
                  >
                    <LuTrash /> Delete
                  </Button>
                  <Button variant="outline" size="sm" onClick={(e) => handleMultipleDownload(e)}>
                    <LuFileBox /> Download
                  </Button>
                </ActionBar.Content>
              </ActionBar.Positioner>
            </Portal>
          </ActionBar.Root>
        </VStack>
      </VStack>
      <Dialog.Root lazyMount open={openDeleteDialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger />
              <Dialog.Header>
                <Dialog.Title>Delete files</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <Dialog.Description>
                  Are you sure you want to delete these files?
                </Dialog.Description>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button
                      size="sm"
                      onClick={() => {
                        setOpenDeleteDialog(false);
                        setSelection([]);
                      }}
                    >
                      Cancel
                    </Button>
                  </Dialog.ActionTrigger>
                  <Dialog.ActionTrigger asChild>
                    <Button
                      size="sm"
                      colorPalette="red"
                      onClick={(e) => {
                        e.preventDefault();
                        selection.map((fileId) => {
                          return handleDeleteFile(fileId);
                        });
                        setSelection([]);
                      }}
                    >
                      Delete
                    </Button>
                  </Dialog.ActionTrigger>
                </Dialog.Footer>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </VStack>
  );
}
