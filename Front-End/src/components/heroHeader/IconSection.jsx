import { Box, Container, Stack, Typography, useTheme } from '@mui/material';

import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import AccessAlarmOutlinedIcon from '@mui/icons-material/AccessAlarmOutlined';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';
import Divider from '@mui/material/Divider';

const iconData = [
  {
    icon: <ElectricBoltIcon fontSize="large" sx={{ ml: { xs: 3 } }} />,
    test: 'Fast Deliver',
    supTest: 'Start From $10',
  },
  {
    icon: (
      <WorkspacePremiumOutlinedIcon fontSize="large" sx={{ ml: { xs: 3 } }} />
    ),
    test: 'ElectricBoltIcon',
    supTest: '7 Days Back',
  },
  {
    icon: <AccessAlarmOutlinedIcon fontSize="large" sx={{ ml: { xs: 3 } }} />,
    test: '365 Days',
    supTest: 'For free return',
  },
  {
    icon: <CreditScoreOutlinedIcon fontSize="large" sx={{ ml: { xs: 3 } }} />,
    test: 'Payment',
    supTest: 'Secure system',
  },
];

const IconSection = () => {
  const theme = useTheme();
  return (
    <Container maxWidth="xl" sx={{ my: 1.5 }}>
      <Stack direction={'row'} flexWrap={'wrap'} gap={0.8}>
        {iconData.map((item, i) => {
          return (
            <Box
              key={i}
              sx={{
                bgcolor: theme.palette.mode == 'light' ? '#928484' : '#494242',
                color: 'white',
                width: 200,
                py: 1.6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'left', sm: 'center' },
                flexGrow: 1,
                gap: 3,
              }}
            >
              {item.icon}
              <Box>
                <Typography variant="body1">{item.test}</Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 300,
                  }}
                >
                  {item.supTest}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Stack>
    </Container>
  );
};

export default IconSection;
