/**
 * @概要 旅行追加フォームコンポーネント
 * @責務 新しい旅行の情報入力フォームを提供し、バリデーション後にAPIへ送信する
 * @補足 MUI v9対応: Typography の fontWeight、Box の display/gap は sx 内に記述する
 *       Stack の flexWrap/gap/mt も sx 内に記述する
 */
import React, { useState } from 'react'
import {
  Box, Button, TextField, Typography,
  Paper, Alert, Chip, Stack,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import useAddTrip from '../model/useAddTrip'
import type { TripFormData } from '../../../entities/trip/model/types'

/** AddTripFormコンポーネントのProps型 */
interface AddTripFormProps {
  onSuccess?: () => void
}

/**
 * 旅行追加フォームコンポーネント
 */
const AddTripForm: React.FC<AddTripFormProps> = ({ onSuccess }) => {
  const [title, setTitle] = useState<string>('')
  const [destination, setDestination] = useState<string>('')
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [coverImage, setCoverImage] = useState<string>('')
  const [tagInput, setTagInput] = useState<string>('')
  const [tags, setTags] = useState<string[]>([])
  const [validationError, setValidationError] = useState<string>('')

  const { addTrip, loading, error } = useAddTrip(() => {
    resetForm()
    onSuccess?.()
  })

  const resetForm = (): void => {
    setTitle('')
    setDestination('')
    setStartDate('')
    setEndDate('')
    setDescription('')
    setCoverImage('')
    setTags([])
    setTagInput('')
    setValidationError('')
  }

  const handleAddTag = (): void => {
    const trimmed = tagInput.trim()
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed])
    }
    setTagInput('')
  }

  const handleDeleteTag = (tagToDelete: string): void => {
    setTags(tags.filter((tag) => tag !== tagToDelete))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    if (!title || !destination || !startDate || !endDate) {
      setValidationError('タイトル、旅行先、日程は必須項目です')
      return
    }
    if (new Date(startDate) > new Date(endDate)) {
      setValidationError('開始日は終了日より前の日付を入力してください')
      return
    }
    setValidationError('')
    const tripData: TripFormData = {
      title, destination, startDate, endDate, description, coverImage, tags,
    }
    await addTrip(tripData)
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      {/* MUI v9: fontWeight は sx 内に記述 */}
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
        新しい旅行を追加
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        {validationError && (
          <Alert severity="warning" sx={{ mb: 2 }}>{validationError}</Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        <TextField
          label="旅行タイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth required margin="normal"
          placeholder="例：京都の春旅行"
        />
        <TextField
          label="旅行先"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          fullWidth required margin="normal"
          placeholder="例：京都, 日本"
        />
        <TextField
          label="開始日"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          fullWidth required margin="normal"
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="終了日"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          fullWidth required margin="normal"
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="旅行の説明"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth multiline rows={3} margin="normal"
          placeholder="旅行の思い出や感想を入力してください"
        />
        <TextField
          label="カバー画像URL（任意）"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          fullWidth margin="normal"
          placeholder="https://..."
        />

        <Box sx={{ mt: 2 }}>
          {/* MUI v9: display/gap は sx 内に記述 */}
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
              placeholder="例：日本、ビーチ"
            />
            <Button onClick={handleAddTag} variant="outlined" startIcon={<AddIcon />}>
              追加
            </Button>
          </Box>
          {/* MUI v9: Stack の flexWrap/gap/mt も sx 内に記述する */}
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {tags.map((tag) => (
              <Chip key={tag} label={tag} onDelete={() => handleDeleteTag(tag)} size="small" />
            ))}
          </Stack>
        </Box>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? '追加中...' : '旅行を追加'}
        </Button>
      </Box>
    </Paper>
  )
}

export default AddTripForm
