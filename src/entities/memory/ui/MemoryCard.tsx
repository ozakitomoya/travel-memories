/**
 * @概要 思い出カードUIコンポーネント
 * @責務 1件の思い出情報をカード形式で表示し、削除機能を提供する
 * @補足 MUI v9対応: Typography の fontWeight/mb は sx 内に、Box の CSS も sx 内に記述する
 *       onDeleteの引数を (id: number) => void と型定義することで削除IDの型安全性を確保
 */
import React from 'react'
import {
  Card, CardContent, CardMedia, CardActions,
  Typography, Box, Chip, IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import { formatDate } from '../../../shared/lib/formatDate'
import type { Memory } from '../model/types'

/** MemoryCardコンポーネントのProps型 */
interface MemoryCardProps {
  memory: Memory
  onDelete?: (id: number) => void
}

/**
 * 思い出情報を表示するカードコンポーネント
 */
const MemoryCard: React.FC<MemoryCardProps> = ({ memory, onDelete }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height={160}
        image={memory.imageUrl || 'https://placehold.co/400x160?text=No+Image'}
        alt={memory.title}
        sx={{ objectFit: 'cover' }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        {/* MUI v9: fontWeight は sx 内に記述 */}
        <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
          {memory.title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <CalendarTodayIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {formatDate(memory.date)}
          </Typography>
        </Box>

        {memory.description && (
          // MUI v9: mb は sx 内に記述
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {memory.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {memory.tags?.map((tag) => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <IconButton
          size="small"
          color="error"
          onClick={() => onDelete?.(memory.id)}
          aria-label="思い出を削除"
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  )
}

export default MemoryCard
