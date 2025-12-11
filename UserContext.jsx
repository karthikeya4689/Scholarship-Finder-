import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [searchPreferences, setSearchPreferences] = useState({
        income_level: '',
        field_of_study: '',
        location: '',
        ethnicity: '',
    });

    // Load user data from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('scholarshipFinderUser');
        const storedFavorites = localStorage.getItem('scholarshipFinderFavorites');
        const storedPreferences = localStorage.getItem('scholarshipFinderPreferences');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        if (storedFavorites) {
            setFavorites(JSON.parse(storedFavorites));
        }
        if (storedPreferences) {
            setSearchPreferences(JSON.parse(storedPreferences));
        }
    }, []);

    // Save user data to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem('scholarshipFinderUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('scholarshipFinderUser');
        }
    }, [user]);

    useEffect(() => {
        localStorage.setItem('scholarshipFinderFavorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem('scholarshipFinderPreferences', JSON.stringify(searchPreferences));
    }, [searchPreferences]);

    const updateUser = (userData) => {
        setUser(userData);
    };

    const addFavorite = (scholarshipId) => {
        if (!favorites.includes(scholarshipId)) {
            setFavorites([...favorites, scholarshipId]);
        }
    };

    const removeFavorite = (scholarshipId) => {
        setFavorites(favorites.filter(id => id !== scholarshipId));
    };

    const isFavorite = (scholarshipId) => {
        return favorites.includes(scholarshipId);
    };

    const updatePreferences = (preferences) => {
        setSearchPreferences({ ...searchPreferences, ...preferences });
    };

    const clearUser = () => {
        setUser(null);
        setFavorites([]);
        setSearchPreferences({
            income_level: '',
            field_of_study: '',
            location: '',
            ethnicity: '',
        });
    };

    const value = {
        user,
        updateUser,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        searchPreferences,
        updatePreferences,
        clearUser,
    };

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
