/**
 * @概要 旅行カードUIコンポーネント
 * @責務 1件の旅行情報をMUIのCardを使ってカード形式で表示する
 * @補足 MUI v9対応: Box の display/alignItems/gap/mb 等は全て sx={{ }} 内に記述する
 *       TripCardPropsインターフェースでtrip必須・onClickオプショナルを明示する
 */
import React from 'react'
import {
  Card, CardActionArea, CardContent, CardMedia,
  Typography, Box, Chip,
} from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import { formatDateRange, calcNights } from '../../../shared/lib/formatDate'
import type { Trip } from '../model/types'

/** TripCardコンポーネントのProps型 */
interface TripCardProps {
  trip: Trip
  onClick?: (trip: Trip) => void
}

/**
 * 旅行情報を表示するカードコンポーネント
 */
const TripCard: React.FC<TripCardProps> = ({ trip, onClick }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea onClick={() => onClick?.(trip)} sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height={180}
          image={trip.coverImage || 'https://placehold.co/400x180?text=No+Image'}
          alt={trip.title}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent>
          <Typography variant="h6" gutterBottom noWrap>
            {trip.title}
          </Typography>

          {/* MUI v9: display/alignItems/gap/mb を sx 内に記述 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
            <LocationOnIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {trip.destination}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <CalendarTodayIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {formatDateRange(trip.startDate, trip.endDate)}
              {' '}（{calcNights(trip.startDate, trip.endDate)}泊）
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {trip.tags?.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" />
            ))}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default TripCard
