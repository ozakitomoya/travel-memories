/**
 * @概要 ナビゲーションサイドバーウィジェット
 * @責務 左サイドバーのメニューを提供し、クリックで表示ビューを切り替える
 * @補足 NavItemインターフェースでメニュー項目の型を定義し配列を型安全に管理する
 *       currentViewをstring型にすることでMainPageのViewType型と疎結合を保つ（FSD遵守）
 */
import React from 'react'
import {
  Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Divider, Typography, Box,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import ExploreIcon from '@mui/icons-material/Explore'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import { DRAWER_WIDTH } from '../AppHeader'

/** ナビゲーションメニュー項目の型 */
interface NavItem {
  label: string
  icon: React.ReactNode  // JSX要素を受け取るためReactNode型を使用
  view: string
}

/** NavigationSidebarコンポーネントのProps型 */
interface NavigationSidebarProps {
  currentView: string               // 現在表示中のビュー識別子
  onViewChange: (view: string) => void  // ビュー切り替えコールバック
}

// NAV_ITEMS配列をNavItem[]型として定義することでviewプロパティの型安全性を確保する
const NAV_ITEMS: NavItem[] = [
  { label: 'ダッシュボード', icon: <DashboardIcon />, view: 'dashboard' },
  { label: '旅行一覧', icon: <ExploreIcon />, view: 'trips' },
  { label: '旅行を追加', icon: <AddCircleIcon />, view: 'addTrip' },
]

/**
 * 左サイドバーナビゲーションコンポーネント
 */
const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  currentView,
  onViewChange,
}) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }} color="primary">
            Travel Memories
          </Typography>
          <Typography variant="caption" color="text.secondary">
            旅の記録
          </Typography>
        </Box>
      </Toolbar>
      <Divider />

      <List>
        {NAV_ITEMS.map((item: NavItem) => (
          <ListItem key={item.view} disablePadding>
            <ListItemButton
              selected={currentView === item.view}
              onClick={() => onViewChange(item.view)}
            >
              <ListItemIcon
                sx={{
                  color: currentView === item.view ? 'primary.main' : 'inherit',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  )
}

export default NavigationSidebar
