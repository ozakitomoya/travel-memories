/**
 * @概要 旅行一覧ビューウィジェット
 * @責務 全旅行をレスポンシブなカードグリッドで表示し、詳細表示・削除機能を提供する
 * @補足 deleteTargetをTrip | null型にすることで
 *       nullチェックをTypeScriptの型ガードで安全に行える
 *       Boolean(deleteTarget)でnullを確認し、ダイアログの表示制御に使う
 */
import React, { useState } from 'react'
import {
  Box, Typography, Grid, Button,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material'
import ExploreIcon from '@mui/icons-material/Explore'
import TripCard from '../../entities/trip/ui/TripCard'
import LoadingSpinner from '../../shared/ui/LoadingSpinner'
import ErrorMessage from '../../shared/ui/ErrorMessage'
import EmptyState from '../../shared/ui/EmptyState'
import useTrips from '../../entities/trip/model/useTrips'
import useDeleteTrip from '../../features/deleteTrip/model/useDeleteTrip'
import type { Trip } from '../../entities/trip/model/types'

/** TripListViewコンポーネントのProps型 */
interface TripListViewProps {
  onTripSelect?: (trip: Trip) => void
}

/**
 * 旅行一覧を表示するビューコンポーネント
 */
const TripListView: React.FC<TripListViewProps> = ({ onTripSelect }) => {
  const { trips, loading, error, refetch } = useTrips()

  // 削除確認ダイアログの対象旅行（nullの場合はダイアログ非表示）
  // Trip | null のユニオン型で状態を型安全に管理する
  const [deleteTarget, setDeleteTarget] = useState<Trip | null>(null)

  const { removeTrip, loading: deleting } = useDeleteTrip(() => {
    setDeleteTarget(null)
    refetch()
  })

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
        旅行一覧
      </Typography>

      {trips.length === 0 ? (
        <EmptyState
          message="旅行がまだ追加されていません。左メニューから追加してください。"
          icon={<ExploreIcon sx={{ fontSize: 60 }} />}
        />
      ) : (
        <Grid container spacing={3}>
          {trips.map((trip) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={trip.id}>
              <Box sx={{ position: 'relative' }}>
                <TripCard trip={trip} onClick={onTripSelect} />
                <Button
                  size="small"
                  color="error"
                  variant="contained"
                  onClick={(e: React.MouseEvent) => {
                    // 親のCardActionAreaへのイベント伝搬を止める
                    e.stopPropagation()
                    setDeleteTarget(trip)
                  }}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    opacity: 0.85,
                    minWidth: 'unset',
                    fontSize: '0.7rem',
                    py: 0.3,
                    px: 1,
                  }}
                >
                  削除
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Boolean(deleteTarget)でnullチェック：nullの場合falseとなりダイアログを非表示 */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
      >
        <DialogTitle>旅行の削除</DialogTitle>
        <DialogContent>
          「{deleteTarget?.title}」を削除してもよろしいですか？
          この操作は元に戻せません。
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>キャンセル</Button>
          <Button
            color="error"
            variant="contained"
            disabled={deleting}
            onClick={() => {
              // deleteTarget は null でないことが保証されているが
              // TypeScript の型チェックのために optional chaining を使う
              if (deleteTarget) removeTrip(deleteTarget.id)
            }}
          >
            {deleting ? '削除中...' : '削除する'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default TripListView
