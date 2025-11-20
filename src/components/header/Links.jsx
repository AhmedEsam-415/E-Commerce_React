import { Box, Paper, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { accordionData } from './data/accordionData';

import KeyboardArrowRightOutlinedIcon from '@mui/icons-material/KeyboardArrowRightOutlined';

const Links = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', flex: 1 }}>
      {accordionData.map((item, index) => {
        return (
          <Box
            key={index}
            sx={{
              flex: 1,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 1.5,
              ':hover .paperShow': { display: 'block' },
            }}
          >
            <Typography sx={{ pr: 4 }} variant="body1">
              {item.title}
            </Typography>
            <ExpandMoreIcon fontSize="small" />

            <Paper
              className="paperShow"
              elevation={2}
              sx={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-25%)',
                minWidth: '250px',
                display: 'none',
                zIndex: 15,
              }}
            >
              <nav aria-label="secondary mailbox folders">
                <List>
                  {Object.values(item.Links).map((subLink, i) => {
                    if (typeof subLink === 'string') {
                      return (
                        <Box
                          key={i}
                          sx={{
                            position: 'relative',
                            '&:hover .showPaper': {
                              display: 'block',
                            },
                          }}
                        >
                          <ListItem disablePadding>
                            <ListItemButton
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <ListItemText
                                primary={subLink}
                                sx={{
                                  '.MuiTypography-root': {
                                    fontSize: '15px',
                                  },
                                }}
                              />
                            </ListItemButton>
                          </ListItem>
                        </Box>
                      );
                    }

                    if (typeof subLink === 'object') {
                      return (
                        <Box
                          key={i}
                          sx={{
                            position: 'relative',
                            '&:hover .showPaperTwo': { display: 'block' },
                            '& .showPaperTwo:hover': { display: 'block' },
                          }}
                        >
                          {/* ----------- Main Item -------------- */}
                          <ListItem disablePadding>
                            <ListItemButton
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <ListItemText
                                primary={subLink.name}
                                sx={{
                                  '.MuiTypography-root': { fontSize: '15px' },
                                }}
                              />
                              <KeyboardArrowRightOutlinedIcon />
                            </ListItemButton>
                          </ListItem>

                          {/* ------------ Dropdown (sub items) ------------- */}
                          <Box
                            className="showPaperTwo"
                            elevation={2}
                            sx={{
                              position: 'absolute',
                              top: '40%',
                              left: '100%',
                              minWidth: '250px',
                              display: 'none',
                              zIndex: 10,
                            }}
                          >
                            <Paper sx={{ ml: 1.5, width: '100%' }}>
                              <nav aria-label="secondary mailbox folders">
                                <List>
                                  {Object.values(subLink)
                                    .slice(1)
                                    .map((sub, i) => {
                                      return (
                                        <Box
                                          key={i}
                                          sx={{
                                            position: 'relative',
                                            '&:hover .showPaperTwo': {
                                              display: 'block',
                                            },
                                          }}
                                        >
                                          <ListItem disablePadding>
                                            <ListItemButton
                                              sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                              }}
                                            >
                                              <ListItemText
                                                primary={sub}
                                                sx={{
                                                  '.MuiTypography-root': {
                                                    fontSize: '15px',
                                                  },
                                                }}
                                              />
                                            </ListItemButton>
                                          </ListItem>
                                        </Box>
                                      );
                                    })}
                                </List>
                              </nav>
                            </Paper>
                          </Box>
                        </Box>
                      );
                    }
                  })}
                </List>
              </nav>
            </Paper>
          </Box>
        );
      })}
    </Box>
  );
};

export default Links;
