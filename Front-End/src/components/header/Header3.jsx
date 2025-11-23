//# MUI Imports
import {
  alpha,
  Box,
  Container,
  IconButton,
  ListItemIcon,
  Paper,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';

//# Menu Items import
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';

//# Icons import
import MenuIcon from '@mui/icons-material/Menu';
import WindowIcon from '@mui/icons-material/Window';
import KeyboardArrowRightOutlinedIcon from '@mui/icons-material/KeyboardArrowRightOutlined';
import { Close } from '@mui/icons-material';

//# Drawer Imports
import Drawer from '@mui/material/Drawer';
import ListItem from '@mui/material/ListItem';

//# Accordion Imports
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

//# Data Imports
import { accordionData } from './data/accordionData';
import { categorieData } from './data/categorieData';
import Links from './Links';

const Header3 = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClose = () => {
    setAnchorEl(null);
  };
  const theme = useTheme();

  //# Drawer State and Functions
  const [state, setState] = useState({
    top: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{
        height: anchor === 'top' || anchor === 'bottom' ? '100vh' : 250,
        display: 'flex',

        backgroundColor:
          theme.palette.mode === 'light'
            ? alpha(theme.palette.common.black, 0.15)
            : alpha(theme.palette.common.white, 0.15),
        '&:hover': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? alpha(theme.palette.common.black, 0.25)
              : alpha(theme.palette.common.white, 0.25),
        },
      }}
      role="presentation"
      onKeyDown={toggleDrawer(anchor, false)}
    >
      {/* X button placed at the end of the UL */}
      <ListItem
        disablePadding
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <Box
          sx={{
            width: { xs: 400, sm: 750 },
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <IconButton
            onClick={toggleDrawer(anchor, false)}
            aria-label="close"
            sx={{
              mb: 1,
              transition: 'transform 300ms ease',
              '&:hover': {
                color: 'red',
                transform: 'rotate(180deg)',
              },
            }}
          >
            <Close />
          </IconButton>
        </Box>

        {accordionData.map((item, index) => {
          return (
            <Accordion
              key={index}
              sx={{ width: { xs: 400, sm: 750 }, px: 1, py: 1 }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <Typography component="span">{item.title}</Typography>
              </AccordionSummary>

              {/* هنا المهم: رجّعنا البيانات فعلاً */}
              {Object.values(item.Links).map((subLink, i) => {
                // لو string اطبعه عادي
                if (typeof subLink === 'string') {
                  return (
                    <Accordion key={i}>
                      <AccordionSummary
                        aria-controls="panel2-content"
                        id="panel2-header"
                      >
                        <Typography component="span">{subLink}</Typography>
                      </AccordionSummary>
                    </Accordion>
                  );
                }

                // لو object (زي link2)
                if (typeof subLink === 'object') {
                  return (
                    <Accordion>
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                      >
                        <Typography component="span">{subLink.name}</Typography>
                      </AccordionSummary>

                      {Object.values(subLink)
                        .slice(1)
                        .map((sub, i) => {
                          return (
                            <AccordionDetails key={i}>
                              <Accordion>
                                <AccordionSummary
                                  aria-controls="panel2-content"
                                  id="panel2-header"
                                >
                                  <Typography component="span">
                                    {sub}
                                  </Typography>
                                </AccordionSummary>
                              </Accordion>
                            </AccordionDetails>
                          );
                        })}
                    </Accordion>
                  );
                }
              })}
            </Accordion>
          );
        })}
      </ListItem>
    </Box>
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 3 }}>
      <Stack
        direction="row"
        alignItems="center"
        sx={{
          py: 1,
          '@media (max-width:1024px)': {
            justifyContent: 'space-between',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            spacing: 1,
            p: 0.7,
            borderRadius: 1,

            bgcolor:
              theme.palette.mode === 'light'
                ? alpha(theme.palette.common.black, 0.15)
                : alpha(theme.palette.common.white, 0.15),

            '&:hover': {
              bgcolor:
                theme.palette.mode === 'light'
                  ? alpha(theme.palette.common.black, 0.25)
                  : alpha(theme.palette.common.white, 0.25),
            },

            cursor: 'default',
          }}
          onClick={(e) =>
            setAnchorEl((prev) => (prev ? null : e.currentTarget))
          } // افتح/اقفل لما تدوس في أي مكان بالبوكس
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              width: { xs: '10rem', sm: '14rem' },
            }}
          >
            <WindowIcon sx={{ cursor: 'pointer' }} />
            <Button
              id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-expanded={open ? 'true' : undefined}
              aria-haspopup="true"
              disableRipple
              sx={{
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              Categories
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  'aria-labelledby': 'basic-button',
                },
              }}
            >
              {categorieData.map((item, index) => {
                return (
                  <MenuItem
                    sx={{
                      p: '10px 25px',
                      width: { xs: '11.25rem', sm: '15.625rem' },
                    }}
                    key={index}
                    onClick={handleClose}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    {item.label}
                  </MenuItem>
                );
              })}
            </Menu>
          </Box>

          <KeyboardArrowRightOutlinedIcon />
        </Box>
        {useMediaQuery('(max-width:1024px)') ? (
          <IconButton onClick={toggleDrawer('top', true)}>
            <MenuIcon />
          </IconButton>
        ) : (
          <Links />
        )}
        <Drawer
          anchor="top"
          open={state.top}
          onClose={toggleDrawer('top', false)}
        >
          {list('top')}
        </Drawer>
        c
      </Stack>
    </Container>
  );
};

export default Header3;
