/**
 * @概要 ダッシュボードビューウィジェット
 * @責務 旅行と思い出の統計情報と最近の旅行一覧を表示する
 * @補足 SummaryCardPropsインターフェースで内部コンポーネントの型も定義する
 *       useState<Trip[]>のようにジェネリクスで状態変数の型を明示する
 */
import React, { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, Card, CardContent,
  List, ListItem, ListItemText, Divider, Avatar, ListItemAvatar,
  ListItemButton,
} from '@mui/material'
import FlightIcon from '@mui/icons-material/Flight'
import PhotoIcon from '@mui/icons-material/Photo'
import { getTrips } from '../../entities/trip/api/tripApi'
import { getAllMemories } from '../../entities/memory/api/memoryApi'
import LoadingSpinner from '../../shared/ui/LoadingSpinner'
import ErrorMessage from '../../shared/ui/ErrorMessage'
import { formatDateRange } from '../../shared/lib/formatDate'
import type { Trip } from '../../entities/trip/model/types'

/** DashboardViewコンポーネントのProps型 */
interface DashboardViewProps {
  onTripSelect?: (trip: Trip) => void  // 旅行クリック時コールバック（省略可）
}

/** SummaryCardコンポーネントのProps型 */
interface SummaryCardProps {
  title: string
  count: number
  icon: React.ReactNode
  color: string
}

/**
 * ダッシュボード上部のサマリーカードコンポーネント
 */
const SummaryCard: React.FC<SummaryCardProps> = ({ title, count, icon, color }) => (
  <Card elevation={2}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
          {icon}
        </Avatar>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>{count}</Typography>
          <Typography variant="body2" color="text.secondary">{title}</Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
)

/**
 * ダッシュボードビューコンポーネント
 */
const DashboardView: React.FC<DashboardViewProps> = ({ onTripSelect }) => {
  const [trips, setTrips] = useState<Trip[]>([])
  const [memoriesCount, setMemoriesCount] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      setLoading(true)
      try {
        // Promise.allで2つのAPIを並行取得（型推論: [AxiosResponse<Trip[]>, AxiosResponse<Memory[]>]）
        const [tripsRes, memoriesRes] = await Promise.all([
          getTrips(),
          getAllMemories(),
        ])
        setTrips(tripsRes.data)
        setMemoriesCount(memoriesRes.data.length)
      } catch {
        setError('ダッシュボードのデータ取得に失敗しました')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  // 最新3件を開始日降順でソート
  const recentTrips = [...trips]
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
    .slice(0, 3)

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
        ダッシュボード
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <SummaryCard
            title="総旅行数"
            count={trips.length}
            icon={<FlightIcon />}
            color="primary.main"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <SummaryCard
            title="総思い出数"
            count={memoriesCount}
            icon={<PhotoIcon />}
            color="secondary.main"
          />
        </Grid>
      </Grid>

      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
        最近の旅行
      </Typography>
      <Card elevation={2}>
        <List disablePadding>
          {recentTrips.length === 0 ? (
            <ListItem>
              <ListItemText
                primary="旅行がまだ登録されていません"
                sx={{ color: 'text.secondary' }}
              />
            </ListItem>
          ) : (
            recentTrips.map((trip, index) => (
              <React.Fragment key={trip.id}>
                <ListItemButton onClick={() => onTripSelect?.(trip)}>
                  <ListItemAvatar>
                    <Avatar
                      src={trip.coverImage}
                      alt={trip.title}
                      variant="rounded"
                      sx={{ width: 56, height: 56, mr: 1 }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={trip.title}
                    secondary={`${trip.destination} ・ ${formatDateRange(trip.startDate, trip.endDate)}`}
                  />
                </ListItemButton>
                {index < recentTrips.length - 1 && <Divider />}
              </React.Fragment>
            ))
          )}
        </List>
      </Card>
    </Box>
  )
}

export default DashboardView
