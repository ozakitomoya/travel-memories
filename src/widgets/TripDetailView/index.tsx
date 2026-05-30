/**
 * @概要 旅行詳細ビューウィジェット
 * @責務 選択された旅行の詳細情報・思い出一覧を表示し、思い出の追加・削除機能を提供する
 * @補足 trip引数をTrip | null型にすることでTypeScriptの型ガードが機能し
 *       null チェック後のブロックでは trip を Trip型として安全に扱える
 */
import React, { useState } from 'react'
import {
  Box, Typography, Grid, Button, Chip,
  Paper, Divider, IconButton,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'
import MemoryCard from '../../entities/memory/ui/MemoryCard'
import LoadingSpinner from '../../shared/ui/LoadingSpinner'
import ErrorMessage from '../../shared/ui/ErrorMessage'
import EmptyState from '../../shared/ui/EmptyState'
import AddMemoryForm from '../../features/addMemory/ui/AddMemoryForm'
import useMemories from '../../entities/memory/model/useMemories'
import useDeleteMemory from '../../features/deleteMemory/model/useDeleteMemory'
import { formatDateRange, calcNights } from '../../shared/lib/formatDate'
import type { Trip } from '../../entities/trip/model/types'

/** TripDetailViewコンポーネントのProps型 */
interface TripDetailViewProps {
  trip: Trip | null   // null の場合は何も表示しない
  onBack: () => void  // 戻るボタンのコールバック（必須）
}

/**
 * 旅行詳細ビューコンポーネント
 */
const TripDetailView: React.FC<TripDetailViewProps> = ({ trip, onBack }) => {
  const [addMemoryOpen, setAddMemoryOpen] = useState<boolean>(false)

  // useMemoriesはnumber | null を受け取る。trip が null の場合はnullを渡す
  const { memories, loading, error, refetch } = useMemories(trip?.id ?? null)

  const { removeMemory } = useDeleteMemory(refetch)

  // TypeScriptの型ガード：if(!trip) でreturnすることで、以降のコードでは trip は Trip型として推論される
  if (!trip) return null

  if (loading) return <LoadingSpinner message="思い出を読み込み中..." />
  if (error) return <ErrorMessage message={error} />

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <IconButton onClick={onBack} aria-label="旅行一覧に戻る">
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          {trip.title}
        </Typography>
      </Box>

      {/* 旅行情報パネル：カバー画像がある場合はオーバーレイ付き背景画像として表示 */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 3,
          ...(trip.coverImage && {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${trip.coverImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
          }),
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <LocationOnIcon />
          <Typography variant="h6">{trip.destination}</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
          <CalendarTodayIcon />
          <Typography>
            {formatDateRange(trip.startDate, trip.endDate)}
            {' '}（{calcNights(trip.startDate, trip.endDate)}泊）
          </Typography>
        </Box>

        {trip.description && (
          <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2 }}>
            {trip.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {trip.tags?.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={trip.coverImage
                ? { bgcolor: 'rgba(255,255,255,0.25)', color: 'white', borderColor: 'rgba(255,255,255,0.5)' }
                : {}
              }
              variant="outlined"
            />
          ))}
        </Box>
      </Paper>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          思い出 ({memories.length}件)
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddPhotoAlternateIcon />}
          onClick={() => setAddMemoryOpen(true)}
        >
          思い出を追加
        </Button>
      </Box>

      {memories.length === 0 ? (
        <EmptyState
          message="まだ思い出が追加されていません。右上のボタンから追加できます。"
          icon={<PhotoCameraIcon sx={{ fontSize: 60 }} />}
        />
      ) : (
        <Grid container spacing={2}>
          {memories.map((memory) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={memory.id}>
              <MemoryCard memory={memory} onDelete={removeMemory} />
            </Grid>
          ))}
        </Grid>
      )}

      <AddMemoryForm
        open={addMemoryOpen}
        onClose={() => setAddMemoryOpen(false)}
        tripId={trip.id}
        onSuccess={refetch}
      />
    </Box>
  )
}

export default TripDetailView
