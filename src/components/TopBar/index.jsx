import React, { useEffect, useState } from "react";
import {
  AppBar,
  Checkbox,
  FormControlLabel,
  Toolbar,
  Typography,
} from "@mui/material";
import { matchPath, useLocation } from "react-router-dom";

import "./styles.css";
import { useAdvancedFeatures } from "../../context/AdvancedFeaturesContext";
import fetchModel from "../../lib/fetchModelData";

const STUDENT_NAME = "Nguyen Minh Dang - B23DCDT045";
/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar() {
  const location = useLocation();
  const { enabled: advancedEnabled, setEnabled: setAdvancedEnabled } =
    useAdvancedFeatures();
  const [contextTitle, setContextTitle] = useState("");

  useEffect(() => {
    const path = location.pathname;

    const usersListMatch = matchPath({ path: "/users", end: true }, path);
    if (usersListMatch) {
      setContextTitle("Users");
      return;
    }

    const userDetailMatch = matchPath(
      { path: "/users/:userId", end: true },
      path,
    );
    if (userDetailMatch) {
      const { userId } = userDetailMatch.params;
      let cancelled = false;
      fetchModel(`/user/${userId}`)
        .then((user) => {
          if (!cancelled && user) {
            setContextTitle(`${user.first_name} ${user.last_name}`);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setContextTitle("User");
          }
        });
      return () => {
        cancelled = true;
      };
    }

    const photosWithPhotoMatch = matchPath(
      { path: "/photos/:userId/:photoId", end: true },
      path,
    );
    const photosMatch = matchPath(
      { path: "/photos/:userId", end: true },
      path,
    );
    const photoUserId =
      photosWithPhotoMatch?.params.userId || photosMatch?.params.userId;
    if (photoUserId) {
      let cancelled = false;
      fetchModel(`/user/${photoUserId}`)
        .then((user) => {
          if (!cancelled && user) {
            setContextTitle(`Photos of ${user.first_name} ${user.last_name}`);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setContextTitle("Photos");
          }
        });
      return () => {
        cancelled = true;
      };
    }

    setContextTitle("");
    return undefined;
  }, [location.pathname]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Typography variant="h6" color="inherit" component="div">
          {STUDENT_NAME}
        </Typography>
        <div className="topbar-right">
          <Typography
            variant="subtitle1"
            color="inherit"
            component="div"
            className="topbar-context"
          >
            {contextTitle}
          </Typography>
          <FormControlLabel
            sx={{
              color: "inherit",
              marginRight: 0,
              "& .MuiFormControlLabel-label": { fontSize: "0.9rem" },
            }}
            control={
              <Checkbox
                checked={advancedEnabled}
                onChange={(e) => setAdvancedEnabled(e.target.checked)}
                sx={{ color: "inherit", "&.Mui-checked": { color: "inherit" } }}
              />
            }
            label="Enable Advanced Features"
          />
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
