import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Switch from '@mui/material/Switch'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import ListItemIcon from '@mui/material/ListItemIcon'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import SettingsIcon from '@mui/icons-material/Settings'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import ScreenHeader from '../../components/ScreenHeader'

export default function More() {
  const [view, setView] = useState<'main' | 'settings' | 'notice'>('main')
  const [settings, setSettings] = useState({
    push: true,
    vibrate: true,
    oneMinBefore: true,
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  if (view === 'settings') {
    return (
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1.5 }}>
          <IconButton onClick={() => setView('main')} sx={{ mr: 1, ml: -1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            설정
          </Typography>
        </Box>

        <Box sx={{ p: 2, flex: 1, overflowY: 'auto' }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, px: 1 }}>
            알림 설정
          </Typography>
          <Paper sx={{ borderRadius: 3, mb: 3, overflow: 'hidden' }} elevation={0}>
            <List disablePadding>
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="푸시 알림" secondary="도착 알림을 받습니다" />
                <Switch checked={settings.push} onChange={() => handleToggle('push')} />
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="진동" secondary="알림 시 진동으로 알려줍니다" />
                <Switch checked={settings.vibrate} onChange={() => handleToggle('vibrate')} />
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="도착 1분 전 알림" secondary="최종 알림을 한 번 더 받습니다" />
                <Switch checked={settings.oneMinBefore} onChange={() => handleToggle('oneMinBefore')} />
              </ListItemButton>
            </List>
          </Paper>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, px: 1 }}>
            일반
          </Typography>
          <Paper sx={{ borderRadius: 3, mb: 3, overflow: 'hidden' }} elevation={0}>
            <List disablePadding>
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="테마 설정" secondary="시스템 기본값" />
                <ChevronRightIcon color="action" />
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="언어" secondary="한국어" />
                <ChevronRightIcon color="action" />
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton 
                sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }} 
                onClick={() => alert('알림 기록이 삭제되었습니다.')}
              >
                <ListItemText primary="알림 기록 삭제" secondary="저장된 모든 알림 기록을 삭제합니다" />
                <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 'bold' }}>
                  삭제
                </Typography>
              </ListItemButton>
            </List>
          </Paper>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, px: 1 }}>
            정보
          </Typography>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden' }} elevation={0}>
            <List disablePadding>
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="앱 버전" />
                <Typography variant="body2" color="text.secondary">1.0.0</Typography>
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="개인정보 처리방침" />
                <ChevronRightIcon color="action" />
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2, px: 3, display: 'flex', justifyContent: 'space-between' }}>
                <ListItemText primary="이용약관" />
                <ChevronRightIcon color="action" />
              </ListItemButton>
            </List>
          </Paper>
        </Box>
      </Box>
    )
  }

  if (view === 'notice') {
    return (
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1.5 }}>
          <IconButton onClick={() => setView('main')} sx={{ mr: 1, ml: -1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            공지사항
          </Typography>
        </Box>

        <Box sx={{ p: 2, flex: 1, overflowY: 'auto' }}>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden' }} elevation={0}>
            <List disablePadding>
              <ListItemButton sx={{ py: 2.5, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                  <Box component="span" sx={{ backgroundColor: 'error.main', color: 'white', px: 1, py: 0.2, borderRadius: 1, fontSize: '0.75rem', fontWeight: 'bold', mr: 1 }}>
                    중요
                  </Box>
                  <Typography variant="caption" color="text.secondary">2024-07-30</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>8월 1일 요금 정책 변경 안내</Typography>
                  <ChevronRightIcon color="action" />
                </Box>
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2.5, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>2024-07-28</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>3호선 연장 구간 개통 안내</Typography>
                  <ChevronRightIcon color="action" />
                </Box>
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2.5, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>2024-07-25</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>시스템 점검 안내 (8/10)</Typography>
                  <ChevronRightIcon color="action" />
                </Box>
              </ListItemButton>
              <Divider component="li" />
              <ListItemButton sx={{ py: 2.5, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>2024-07-20</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>역 내 음식물 반입 제한 안내</Typography>
                  <ChevronRightIcon color="action" />
                </Box>
              </ListItemButton>
            </List>
          </Paper>
        </Box>
      </Box>
    )
  }

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <ScreenHeader title="더보기" />

      <Box sx={{ p: 2, flex: 1, overflowY: 'auto' }}>
        <Paper sx={{ borderRadius: 3, overflow: 'hidden' }} elevation={0}>
          <List disablePadding>
            <ListItemButton 
              onClick={() => setView('settings')}
              sx={{ py: 2.5, px: 3, display: 'flex', alignItems: 'center' }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <SettingsIcon color="primary" />
              </ListItemIcon>
              <ListItemText 
                primary={<Typography sx={{ fontWeight: 'bold' }}>설정</Typography>} 
                secondary="알림, 테마, 언어 설정" 
              />
              <ChevronRightIcon color="action" />
            </ListItemButton>

            <Divider component="li" />

            <ListItemButton 
              onClick={() => setView('notice')}
              sx={{ py: 2.5, px: 3, display: 'flex', alignItems: 'center' }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <NotificationsIcon sx={{ color: '#ed6c02' }} />
              </ListItemIcon>
              <ListItemText 
                primary={<Typography sx={{ fontWeight: 'bold' }}>공지사항</Typography>} 
                secondary="최신 공지 및 안내" 
              />
              <ChevronRightIcon color="action" />
            </ListItemButton>
          </List>
        </Paper>

        <Paper sx={{ mt: 3, borderRadius: 3, p: 2.5, textAlign: 'center' }} elevation={0}>
          <Typography variant="body2" color="text.secondary">
            버전 1.0.0
          </Typography>
        </Paper>
      </Box>
    </Box>
  )
}