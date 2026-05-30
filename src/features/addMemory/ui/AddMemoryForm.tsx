/**
 * @概要 思い出追加フォームコンポーネント（ダイアログ）
 * @責務 MUIのDialogを使って思い出の情報入力フォームをモーダルで提供する
 * @補足 MUI v9対応: Box の display/gap、Stack の flexWrap/gap/mt を sx 内に記述する
 *       tripIdをnumber型に限定することでstring等の誤渡しをコンパイル時に検出する
 */
import React, { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Alert, Box, Chip, Stack,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import useAddMemory from '../model/useAddMemory'
import type { MemoryFormData } from '../../../entities/memory/model/types'

/** AddMemoryFormコンポーネントのProps型 */
interface AddMemoryFormProps {
  open: boolean
  onClose: () => void
  tripId: number
  onSuccess?: () => void
}

/**
 * 思い出追加ダイアログコンポーネント
 */
const AddMemoryForm: React.FC<AddMemoryFormProps> = ({
  open, onClose, tripId, onSuccess,
}) => {
  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [date, setDate] = useState<string>('')
  const [imageUrl, setImageUrl] = useState<string>('')
  const [tagInput, setTagInput] = useState<string>('')
  const [tags, setTags] = useState<string[]>([])
  const [validationError, setValidationError] = useState<string>('')

  const { addMemory, loading, error } = useAddMemory(() => {
    resetForm()
    onSuccess?.()
    onClose()
  })

  const resetForm = (): void => {
    setTitle('')
    setDescription('')
    setDate('')
    setImageUrl('')
    setTags([])
    setTagInput('')
    setValidationError('')
  }

  const handleClose = (): void => {
    resetForm()
    onClose()
  }

  const handleAddTag = (): void => {
    const trimmed = tagInput.trim()
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed])
    }
    setTagInput('')
  }

  const handleDeleteTag = (tagToDelete: string): void => {
    setTags(tags.filter((t) => t !== tagToDelete))
  }

  const handleSubmit = async (): Promise<void> => {
    if (!title || !date) {
      setValidationError('タイトルと日付は必須項目です')
      return
    }
    setValidationError('')
    const memoryData: MemoryFormData = {
      tripId, title, description, date, imageUrl, tags,
    }
    await addMemory(memoryData)
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>思い出を追加</DialogTitle>

      <DialogContent>
        {validationError && (
          <Alert severity="warning" sx={{ mb: 2 }}>{validationError}</Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        <TextField
          label="タイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth required margin="normal"
          placeholder="例：金閣寺の朝"
        />
        <TextField
          label="日付"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          fullWidth required margin="normal"
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="説明（任意）"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth multiline rows={3} margin="normal"
          placeholder="この思い出について書いてみましょう"
        />
        <TextField
          label="画像URL（任意）"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          fullWidth margin="normal"
          placeholder="https://..."
        />

        <Box sx={{ mt: 1 }}>
          {/* MUI v9: display/gap を sx 内に記述 */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              label="タグを追加"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddTag()
                }
              }}
              size="small"
            />
            <Button onClick={handleAddTag} variant="outlined" startIcon={<AddIcon />}>
              追加
            </Button>
          </Box>
          {/* MUI v9: Stack の flexWrap/gap/mt も sx 内に記述 */}
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {tags.map((tag) => (
              <Chip key={tag} label={tag} onDelete={() => handleDeleteTag(tag)} size="small" />
            ))}
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>キャンセル</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          {loading ? '追加中...' : '追加する'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AddMemoryForm
