/**
 * @概要 メインページコンポーネント
 * @責務 アプリ全体のレイアウトを構成し、useStateによるビュー切り替えを中央管理する
 * @補足 ViewType型でビュー識別子を定義することで
 *       無効なビュー名の設定をTypeScriptがコンパイル時にエラーとして検出する
 *       例：setCurrentView('invalid') はコンパイルエラーになる
 */
import React, { useState } from 'react'
import { Box, Toolbar } from '@mui/material'
import AppHeader, { DRAWER_WIDTH } from '../../widgets/AppHeader'
import NavigationSidebar from '../../widgets/NavigationSidebar'
import DashboardView from '../../widgets/DashboardView'
import TripListView from '../../widgets/TripListView'
import TripDetailView from '../../widgets/TripDetailView'
import AddTripForm from '../../features/addTrip/ui/AddTripForm'
import type { Trip } from '../../entities/trip/model/types'

/**
 * 表示可能なビューの識別子型
 * このユニオン型により、定義外の文字列がcurrentViewにセットされることを防ぐ
 */
type ViewType = 'dashboard' | 'trips' | 'addTrip' | 'tripDetail'

/**
 * メインページコンポーネント
 * AppBar・Sidebar・メインコンテンツの3エリアで構成される
 */
const MainPage: React.FC = () => {
  /**
   * useStateにViewType型を指定することで
   * setCurrentView('invalid') のような誤呼び出しをコンパイルエラーで検出できる
   */
  const [currentView, setCurrentView] = useState<ViewType>('dashboard')

  /**
   * 旅行詳細ビューで表示する旅行データ
   * Trip | null のユニオン型で「未選択」状態をnullで表現する
   */
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)

  /**
   * 旅行を選択して詳細ビューに切り替えるハンドラ
   * 引数の型をTripに限定し、型安全なビュー遷移を実現する
   */
  const handleTripSelect = (trip: Trip): void => {
    setSelectedTrip(trip)
    setCurrentView('tripDetail')
  }

  /**
   * 現在のViewTypeに対応するコンポーネントをswitch文で返す
   * TypeScriptの網羅性チェック（exhaustive check）でcaseの漏れを防ぐ
   */
  const renderContent = (): React.ReactNode => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView onTripSelect={handleTripSelect} />

      case 'trips':
        return <TripListView onTripSelect={handleTripSelect} />

      case 'addTrip':
        return (
          <AddTripForm
            onSuccess={() => setCurrentView('trips')}
          />
        )

      case 'tripDetail':
        return (
          <TripDetailView
            trip={selectedTrip}
            onBack={() => setCurrentView('trips')}
          />
        )

      // ViewTypeにcaseを追加し忘れた場合、TypeScriptのdefaultで検出できる
      default: {
        // never型アサーションで全caseが網羅されていることをコンパイル時に確認
        const _exhaustive: never = currentView
        return _exhaustive
      }
    }
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <AppHeader />

      {/* NavigationSidebarはstring型でviewを受け取る（FSD遵守のため疎結合） */}
      <NavigationSidebar
        currentView={currentView}
        onViewChange={(view) => setCurrentView(view as ViewType)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: `calc(100% - ${DRAWER_WIDTH}px)`,
          minHeight: '100vh',
          bgcolor: 'grey.50',
        }}
      >
        {/* AppBarと同じ高さのスペーサー */}
        <Toolbar />
        {renderContent()}
      </Box>
    </Box>
  )
}

export default MainPage
