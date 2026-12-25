import { Box, Icon, Input, Text, useColorModeValue } from "@chakra-ui/react"
import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react"
import { FiUploadCloud } from "react-icons/fi"

import useCustomToast from "../../hooks/useCustomToast"

interface PdfDropzoneProps {
  onFilesAdded: (files: File[]) => void
}

// Some systems do not report a MIME type, so fall back to the extension.
const isPdf = (file: File) =>
  file.type === "application/pdf" ||
  (file.type === "" && file.name.toLowerCase().endsWith(".pdf"))

const hasFiles = (event: { dataTransfer: DataTransfer | null }) =>
  event.dataTransfer?.types.includes("Files") ?? false

const PdfDropzone = ({ onFilesAdded }: PdfDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const showToast = useCustomToast()
  const idleBorder = useColorModeValue("gray.300", "gray.600")
  const activeBg = useColorModeValue("ui.secondary", "ui.darkSlate")

  // A file dropped next to the zone would otherwise replace the app with the PDF.
  useEffect(() => {
    const preventNavigation = (event: globalThis.DragEvent) => {
      if (hasFiles(event)) event.preventDefault()
    }
    window.addEventListener("dragover", preventNavigation)
    window.addEventListener("drop", preventNavigation)
    return () => {
      window.removeEventListener("dragover", preventNavigation)
      window.removeEventListener("drop", preventNavigation)
    }
  }, [])

  const handleFiles = (files: File[]) => {
    const accepted = files.filter(isPdf)
    const rejected = files.filter((file) => !isPdf(file))

    if (rejected.length > 0) {
      showToast(
        "Only PDF files are accepted",
        `Ignored: ${rejected.map((file) => file.name).join(", ")}`,
        "error",
      )
    }
    if (accepted.length > 0) onFilesAdded(accepted)
  }

  const handleDragOver = (event: DragEvent) => {
    if (!hasFiles(event)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = "copy"
    setIsDragging(true)
  }

  const handleDragLeave = (event: DragEvent) => {
    // Ignore moves between the zone and its own children.
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
    setIsDragging(false)
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    setIsDragging(false)
    handleFiles(Array.from(event.dataTransfer.files))
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFiles(Array.from(event.target.files ?? []))
    // Allow picking the same file again after it was removed.
    event.target.value = ""
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter" && event.key !== " ") return
    event.preventDefault()
    inputRef.current?.click()
  }

  return (
    <>
      <Input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        display="none"
        onChange={handleChange}
      />
      <Box
        role="button"
        tabIndex={0}
        aria-label="Add PDF files"
        onClick={() => inputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        p={10}
        textAlign="center"
        cursor="pointer"
        borderWidth={2}
        borderStyle="dashed"
        borderRadius={12}
        borderColor={isDragging ? "ui.main" : idleBorder}
        bg={isDragging ? activeBg : undefined}
        transition="all 0.15s"
        _hover={{ borderColor: "ui.main" }}
        _focusVisible={{ borderColor: "ui.main", boxShadow: "outline" }}
      >
        <Icon as={FiUploadCloud} boxSize={10} color="ui.main" mb={3} />
        <Text fontWeight="bold">
          {isDragging ? "Drop your PDFs here" : "Drag and drop your PDFs here"}
        </Text>
        <Text fontSize="sm" color="ui.dim">
          or click to browse
        </Text>
      </Box>
    </>
  )
}

export default PdfDropzone
