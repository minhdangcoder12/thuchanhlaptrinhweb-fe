import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Divider,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import {
  Link as RouterLink,
  useNavigate,
  useParams,
} from "react-router-dom";

import "./styles.css";
import { useAdvancedFeatures } from "../../context/AdvancedFeaturesContext";
import fetchModel from "../../lib/fetchModelData";
import formatDateTime from "../../lib/formatDateTime";
import imageUrlFromFileName from "../../lib/imageFromFileName";

function CommentBlock({ comment }) {
  const author = comment.user;
  const authorName = author
    ? `${author.first_name} ${author.last_name}`
    : "Unknown user";
  const authorId = author && author._id;

  return (
    <Box className="user-photos-comment" sx={{ py: 1 }}>
      <Typography variant="caption" color="text.secondary" display="block">
        {formatDateTime(comment.date_time)}
      </Typography>
      <Typography variant="body2" component="span">
        {authorId ? (
          <Link component={RouterLink} to={`/users/${authorId}`}>
            {authorName}
          </Link>
        ) : (
          authorName
        )}
        {": "}
        {comment.comment}
      </Typography>
    </Box>
  );
}

function PhotoCard({ photo }) {
  const src = imageUrlFromFileName(photo.file_name);
  const comments = Array.isArray(photo.comments) ? photo.comments : [];

  return (
    <Card variant="outlined" className="user-photos-card" sx={{ mb: 3 }}>
      {src ? (
        <CardMedia
          component="img"
          image={src}
          alt={photo.file_name || "User photo"}
          sx={{ maxHeight: 480, objectFit: "contain", bgcolor: "grey.100" }}
        />
      ) : (
        <Box sx={{ p: 2, bgcolor: "grey.200" }}>
          <Typography variant="body2" color="text.secondary">
            Missing image: {photo.file_name}
          </Typography>
        </Box>
      )}
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          {formatDateTime(photo.date_time)}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Comments
        </Typography>
        {comments.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No comments yet.
          </Typography>
        ) : (
          <Stack divider={<Divider flexItem />} spacing={0}>
            {comments.map((c) => (
              <CommentBlock key={c._id} comment={c} />
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const { userId, photoId } = useParams();
  const navigate = useNavigate();
  const { enabled: advanced } = useAdvancedFeatures();

  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setPhotos([]);
    setError(null);
    setLoading(true);
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        if (!cancelled) {
          setPhotos(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || String(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const currentIndex = useMemo(() => {
    if (!photoId || photos.length === 0) {
      return -1;
    }
    return photos.findIndex((p) => p._id === photoId);
  }, [photoId, photos]);

  useEffect(() => {
    if (!advanced || photos.length === 0) {
      return;
    }
    if (currentIndex < 0) {
      navigate(`/photos/${userId}/${photos[0]._id}`, { replace: true });
    }
  }, [advanced, photos, currentIndex, userId, navigate]);

  if (error) {
    return (
      <Typography color="error" variant="body1">
        Could not load photos: {error}
      </Typography>
    );
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 2 }}>
        <CircularProgress size={28} />
        <Typography variant="body2">Loading photos…</Typography>
      </Box>
    );
  }

  if (photos.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        This user has not uploaded any photos.
      </Typography>
    );
  }

  if (!advanced) {
    return (
      <Box className="user-photos-root">
        {photos.map((photo) => (
          <PhotoCard key={photo._id} photo={photo} />
        ))}
      </Box>
    );
  }

  const idx = currentIndex >= 0 ? currentIndex : 0;
  const current = photos[idx];
  const atFirst = idx <= 0;
  const atLast = idx >= photos.length - 1;

  const go = (delta) => {
    const next = idx + delta;
    if (next < 0 || next >= photos.length) {
      return;
    }
    navigate(`/photos/${userId}/${photos[next]._id}`);
  };

  return (
    <Box className="user-photos-root user-photos-advanced">
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="center"
        sx={{ mb: 2 }}
      >
        <Button variant="outlined" disabled={atFirst} onClick={() => go(-1)}>
          Previous
        </Button>
        <Typography variant="body2" color="text.secondary">
          Photo {idx + 1} of {photos.length}
        </Typography>
        <Button variant="outlined" disabled={atLast} onClick={() => go(1)}>
          Next
        </Button>
      </Stack>
      {current ? <PhotoCard photo={current} /> : null}
    </Box>
  );
}

export default UserPhotos;
