import { Flex, Icon, IconButton, List, ListItem, Text } from "@chakra-ui/react"
import { FiFileText, FiX } from "react-icons/fi"

interface PdfFileListProps {
  files: File[]
  onRemove: (file: File) => void
}

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.ceil(bytes / 1024)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`

const PdfFileList = ({ files, onRemove }: PdfFileListProps) => (
  <List spacing={2} mt={4}>
    {files.map((file) => (
      <ListItem key={`${file.name}-${file.size}-${file.lastModified}`}>
        <Flex align="center" gap={3} p={3} borderWidth={1} borderRadius={8}>
          <Icon as={FiFileText} color="ui.main" />
          <Text flex="1" minW={0} noOfLines={1} title={file.name}>
            {file.name}
          </Text>
          <Text fontSize="sm" color="ui.dim" whiteSpace="nowrap">
            {formatSize(file.size)}
          </Text>
          <IconButton
            aria-label={`Remove ${file.name}`}
            icon={<FiX />}
            size="sm"
            variant="ghost"
            onClick={() => onRemove(file)}
          />
        </Flex>
      </ListItem>
    ))}
  </List>
)

export default PdfFileList
