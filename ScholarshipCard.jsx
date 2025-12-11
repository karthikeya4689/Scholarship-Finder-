import React from 'react';
import { Card, CardContent, Typography, Chip, Box, IconButton, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useUser } from '../context/UserContext';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';

const ScholarshipCard = ({ scholarship }) => {
    const navigate = useNavigate();
    const { isFavorite, addFavorite, removeFavorite } = useUser();
    const favorite = isFavorite(scholarship.id);

    const handleFavoriteClick = (e) => {
        e.stopPropagation();
        if (favorite) {
            removeFavorite(scholarship.id);
            toast.info('Removed from favorites');
        } else {
            addFavorite(scholarship.id);
            toast.success('Added to favorites!');
        }
    };

    const handleCardClick = () => {
        navigate(`/scholarship/${scholarship.id}`);
    };

    const getDeadlineColor = () => {
        const deadline = new Date(scholarship.deadline);
        const now = new Date();
        const daysUntil = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));

        if (daysUntil < 30) return 'error';
        if (daysUntil < 60) return 'warning';
        return 'success';
    };

    const getDeadlineText = () => {
        try {
            return formatDistanceToNow(new Date(scholarship.deadline), { addSuffix: true });
        } catch {
            return scholarship.deadline;
        }
    };

    return (
        <Card
            className="hover-lift"
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'visible',
                '&:hover': {
                    borderColor: 'primary.main',
                    '& .favorite-btn': {
                        opacity: 1
                    }
                }
            }}
            onClick={handleCardClick}
        >
            <IconButton
                className="favorite-btn"
                onClick={handleFavoriteClick}
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 2,
                    bgcolor: 'background.paper',
                    boxShadow: 1,
                    opacity: favorite ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    '&:hover': {
                        bgcolor: 'background.paper',
                        transform: 'scale(1.1)'
                    }
                }}
            >
                {favorite ? (
                    <FavoriteIcon sx={{ color: 'error.main' }} />
                ) : (
                    <FavoriteBorderIcon />
                )}
            </IconButton>

            <Box
                sx={{
                    height: 8,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
            />

            <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography
                    variant="h6"
                    gutterBottom
                    sx={{
                        fontWeight: 700,
                        mb: 2,
                        pr: 4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {scholarship.name}
                </Typography>

                <Box sx={{ mb: 2 }}>
                    <Chip
                        label={scholarship.award_amount}
                        size="small"
                        sx={{
                            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                            color: 'white',
                            fontWeight: 600,
                            mb: 1,
                            mr: 1
                        }}
                    />
                    <Chip
                        label={scholarship.field_of_study}
                        size="small"
                        variant="outlined"
                        color="primary"
                        sx={{ mb: 1, mr: 1 }}
                    />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1, color: 'text.secondary' }}>
                    <LocationOnIcon fontSize="small" />
                    <Typography variant="body2">{scholarship.location}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                    <AccessTimeIcon fontSize="small" color={getDeadlineColor()} />
                    <Typography variant="body2" color={`${getDeadlineColor()}.main`} fontWeight={600}>
                        {getDeadlineText()}
                    </Typography>
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        mb: 2
                    }}
                >
                    {scholarship.description}
                </Typography>

                <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                        mt: 'auto',
                        borderRadius: 'var(--radius-md)',
                        textTransform: 'none',
                        fontWeight: 600
                    }}
                >
                    View Details
                </Button>
            </CardContent>
        </Card>
    );
};

export default ScholarshipCard;
