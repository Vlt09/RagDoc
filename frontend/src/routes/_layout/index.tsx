import { Box, Container, Text } from "@chakra-ui/react"
import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"

import PdfDropzone from "../../components/Documents/PdfDropzone"
import PdfFileList from "../../components/Documents/PdfFileList"

export const Route = createFileRoute("/_layout/")({
  component: Home,
})

const isSameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified

function Home() {
  const [files, setFiles] = useState<File[]>([])

  const addFiles = (added: File[]) => {
    setFiles((current) => {
      const next = [...current]
      for (const file of added) {
        if (!next.some((other) => isSameFile(other, file))) next.push(file)
      }
      return next
    })
  }

  const removeFile = (removed: File) =>
    setFiles((current) => current.filter((file) => file !== removed))

  return (
    <Container maxW="full">
      <Box pt={12} m={4}>
        <Text fontSize="2xl" mb={6}>
          DocLens
        </Text>
        <PdfDropzone onFilesAdded={addFiles} />
        <PdfFileList files={files} onRemove={removeFile} />
      </Box>
    </Container>
  )
}
