import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { loadFavourites, removeFavourite } from '../../store/slices/favouriteSlice';
import { AppDispatch, RootState } from '../../store';
import { useTheme } from '../../context/ThemeContext';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';

export const FavouritesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const { theme } = useTheme();

    useEffect(() => {
        dispatch(loadFavourites());
    }, []);

    const handleItemPress = (item: any) => {
        if ('idLeague' in item) {
            navigation.navigate('HomeStack', {
                screen: 'Details',
                params: { league: item },
            });
        } else if ('idSport' in item) {
            navigation.navigate('HomeStack', {
                screen: 'Details',
                params: { sport: item },
            });
        }
    };

    const handleRemoveFavourite = (item: any) => {
        const id = 'idLeague' in item ? item.idLeague : 'idSport' in item ? item.idSport : item.idTeam;
        dispatch(removeFavourite(id));
    };

    const renderItem = ({ item }: { item: any }) => {
        const title = 'strLeague' in item && item.strLeague
            ? item.strLeague
            : 'strSport' in item && item.strSport
                ? item.strSport
                : 'strTeam' in item && item.strTeam
                    ? item.strTeam
                    : 'Item';

        const subtitle = 'strSport' in item && item.strSport
            ? item.strSport
            : 'strFormat' in item && item.strFormat
                ? item.strFormat
                : 'Favourite';

        const alternateText = 'strLeagueAlternate' in item && item.strLeagueAlternate
            ? item.strLeagueAlternate
            : '';

        return (
            <TouchableOpacity
                style={[styles.favouriteCard, { backgroundColor: theme.colors.card }]}
                onPress={() => handleItemPress(item)}
            >
                <View style={styles.favouriteLeft}>
                    <Icon name="heart" size={24} color={theme.colors.primary} />
                    <View style={styles.favouriteInfo}>
                        <Text style={[styles.favouriteTitle, { color: theme.colors.text }]} numberOfLines={1}>
                            {title}
                        </Text>
                        <View style={styles.favouriteMeta}>
                            <Text style={[styles.favouriteSubtitle, { color: theme.colors.textSecondary }]}>
                                {subtitle}
                            </Text>
                            {alternateText && (
                                <>
                                    <Text style={[styles.dot, { color: theme.colors.textSecondary }]}>•</Text>
                                    <Text style={[styles.favouriteSubtitle, { color: theme.colors.textSecondary }]} numberOfLines={1}>
                                        {alternateText}
                                    </Text>
                                </>
                            )}
                        </View>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleRemoveFavourite(item)}
                >
                    <Icon name="delete" size={20} color={theme.colors.error} />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.text }]}>My Favourites</Text>
                <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                    {favourites.length} {favourites.length === 1 ? 'league' : 'league'} saved
                </Text>
            </View>

            {favourites.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Icon name="heart" size={64} color={theme.colors.textLight} />
                    <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                        No favourites yet
                    </Text>
                    <Text style={[styles.emptySubtext, { color: theme.colors.textLight }]}>
                        Start adding your favorite leagues!
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={favourites}
                    keyExtractor={(item) =>
                        'idLeague' in item ? item.idLeague : 'idSport' in item ? item.idSport : 'idTeam' in item ? item.idTeam : Math.random().toString()
                    }
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: scale(24),
        paddingTop: verticalScale(60),
        paddingBottom: verticalScale(16),
    },
    title: {
        fontSize: scaleFont(28),
        fontWeight: '700',
        marginBottom: verticalScale(4),
    },
    subtitle: {
        fontSize: scaleFont(14),
    },
    list: {
        paddingHorizontal: scale(24),
        paddingBottom: verticalScale(24),
    },
    favouriteCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    favouriteLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: scale(12),
    },
    favouriteInfo: {
        marginLeft: scale(16),
        flex: 1,
    },
    favouriteTitle: {
        fontSize: scaleFont(18),
        fontWeight: '600',
        marginBottom: verticalScale(4),
    },
    favouriteMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    favouriteSubtitle: {
        fontSize: scaleFont(14),
    },
    dot: {
        marginHorizontal: scale(6),
    },
    deleteButton: {
        padding: scale(8),
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: scale(48),
    },
    emptyText: {
        fontSize: scaleFont(20),
        fontWeight: '600',
        marginTop: verticalScale(24),
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: scaleFont(14),
        marginTop: verticalScale(8),
        textAlign: 'center',
    },
});
