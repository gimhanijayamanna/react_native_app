import React, { useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Image,
    RefreshControl,
    Alert,
    Animated,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { fetchLeagues, setSelectedLeague } from '../../store/slices/sportsSlice';
import { addFavourite, removeFavourite } from '../../store/slices/favouriteSlice';
import { AppDispatch, RootState } from '../../store';
import { Loading } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { League } from '../../types';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { leagues, loading } = useSelector((state: RootState) => state.sports);
    const { user } = useSelector((state: RootState) => state.auth);
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadLeagues();
    }, []);

    const loadLeagues = async () => {
        try {
            await dispatch(fetchLeagues()).unwrap();
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to load leagues');
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadLeagues();
        setRefreshing(false);
    };

    const handleLeaguePress = (league: League) => {
        dispatch(setSelectedLeague(league));
        navigation.navigate('Details', { league });
    };

    const isFavourite = (leagueId: string) => {
        return favourites.some(
            (item) => 'idLeague' in item && item.idLeague === leagueId
        );
    };

    const toggleFavourite = (league: League) => {
        if (isFavourite(league.idLeague)) {
            dispatch(removeFavourite(league.idLeague));
        } else {
            dispatch(addFavourite(league));
        }
    };

    const filteredLeagues = leagues.filter((league) =>
        league.strLeague.toLowerCase().includes(searchQuery.toLowerCase()) ||
        league.strSport.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'Popular':
                return { bg: '#FFF4E6', text: '#FF9500' };
            case 'Trending':
                return { bg: '#FFE6E6', text: '#FF3B30' };
            case 'Active':
                return { bg: theme.colors.statusBg, text: theme.colors.statusText };
            default:
                return { bg: theme.colors.statusBg, text: theme.colors.statusText };
        }
    };

    const LeagueCard: React.FC<{ item: League }> = ({ item }) => {
        const statusColors = getStatusColor(item.status);
        const scaleAnim = useRef(new Animated.Value(1)).current;

        const handlePressIn = () => {
            Animated.spring(scaleAnim, {
                toValue: 0.95,
                useNativeDriver: true,
            }).start();
        };

        const handlePressOut = () => {
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }).start();
        };

        return (
            <TouchableOpacity
                activeOpacity={1}
                onPress={() => handleLeaguePress(item)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
            >
                <Animated.View
                    style={[
                        styles.leagueCard,
                        { backgroundColor: theme.colors.card },
                        { transform: [{ scale: scaleAnim }] }
                    ]}
                >
                    <View style={styles.imageContainer}>
                        <View style={[styles.circularImageWrapper, { backgroundColor: theme.colors.primary }]}>
                            <Image
                                source={{
                                    uri: item.strBadge || item.strLogo || 'https://via.placeholder.com/120',
                                }}
                                style={styles.leagueImage}
                                resizeMode="contain"
                            />
                        </View>
                    </View>

                    <View style={styles.badgeRow}>
                        {item.status && (
                            <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                                <Icon
                                    name={item.status === 'Popular' ? 'star' : item.status === 'Trending' ? 'trending-up' : 'check-circle'}
                                    size={12}
                                    color={statusColors.text}
                                />
                                <Text style={[styles.statusText, { color: statusColors.text }]}>
                                    {item.status}
                                </Text>
                            </View>
                        )}
                        <TouchableOpacity
                            style={[styles.favouriteButton, { backgroundColor: theme.colors.card }]}
                            onPress={() => toggleFavourite(item)}
                        >
                            <Icon
                                name="heart"
                                size={20}
                                color={isFavourite(item.idLeague) ? theme.colors.primary : theme.colors.textLight}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.leagueInfo}>
                        <Text style={[styles.leagueName, { color: theme.colors.text }]} numberOfLines={1}>
                            {item.strLeague}
                        </Text>
                        <View style={[styles.sportBadge, { backgroundColor: theme.colors.statusBg }]}>
                            <Text style={[styles.sportText, { color: theme.colors.statusText }]}>
                                {item.strSport}
                            </Text>
                        </View>
                        {item.strLeagueAlternate && (
                            <Text style={[styles.leagueAlt, { color: theme.colors.textSecondary }]} numberOfLines={1}>
                                {item.strLeagueAlternate}
                            </Text>
                        )}
                    </View>
                </Animated.View>
            </TouchableOpacity>
        );
    };

    const renderLeague = ({ item }: { item: League }) => <LeagueCard item={item} />;

    if (loading && !refreshing && leagues.length === 0) {
        return <Loading />;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View>
                        <Text style={[styles.welcome, { color: theme.colors.text }]}>
                            Welcome back,
                        </Text>
                        <Text style={[styles.username, { color: theme.colors.primary }]}>
                            {user?.firstName || 'User'}
                        </Text>
                    </View>

                </View>

                <View style={[styles.searchContainer, { backgroundColor: theme.colors.card }]}>
                    <Icon name="magnify" size={20} color={theme.colors.textLight} />
                    <TextInput
                        style={[styles.searchInput, { color: theme.colors.text }]}
                        placeholder="Search leagues or sports..."
                        placeholderTextColor={theme.colors.textLight}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.statsRow}>
                    <View style={[styles.statBox, { backgroundColor: theme.colors.card }]}>
                        <Icon name="star" size={24} color={theme.colors.primary} />
                        <Text style={[styles.statNumber, { color: theme.colors.text }]}>
                            {leagues.filter(l => l.status === 'Popular').length}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Popular
                        </Text>
                    </View>

                    <View style={[styles.statBox, { backgroundColor: theme.colors.card }]}>
                        <Icon name="trending-up" size={24} color={theme.colors.primary} />
                        <Text style={[styles.statNumber, { color: theme.colors.text }]}>
                            {leagues.filter(l => l.status === 'Trending').length}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Trending
                        </Text>
                    </View>

                    <View style={[styles.statBox, { backgroundColor: theme.colors.card }]}>
                        <Icon name="check-circle" size={24} color={theme.colors.primary} />
                        <Text style={[styles.statNumber, { color: theme.colors.text }]}>
                            {leagues.filter(l => l.status === 'Active').length}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Active
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                    Current Leagues
                </Text>
            </View>

            <FlatList
                data={filteredLeagues}
                keyExtractor={(item) => item.idLeague}
                renderItem={renderLeague}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[theme.colors.primary]}
                        tintColor={theme.colors.primary}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Icon name="inbox-outline" size={48} color={theme.colors.textLight} />
                        <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                            No leagues found
                        </Text>
                    </View>
                }
            />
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
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: verticalScale(16),
    },
    welcome: {
        fontSize: scaleFont(16),
        fontWeight: '400',
        marginBottom: verticalScale(4),
    },
    username: {
        fontSize: scaleFont(28),
        fontWeight: '700',
    },
    logo: {
        fontSize: scaleFont(24),
        fontWeight: '700',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: moderateScale(12),
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(12),
    },
    searchInput: {
        flex: 1,
        marginLeft: scale(12),
        fontSize: scaleFont(16),
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: verticalScale(16),
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginHorizontal: scale(4),
    },
    statNumber: {
        fontSize: scaleFont(24),
        fontWeight: '700',
        marginTop: verticalScale(8),
    },
    statLabel: {
        fontSize: scaleFont(12),
        fontWeight: '500',
        marginTop: verticalScale(4),
    },
    list: {
        padding: scale(24),
        paddingTop: verticalScale(8),
    },
    leagueCard: {
        borderRadius: moderateScale(16),
        overflow: 'hidden',
        marginBottom: verticalScale(20),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    imageContainer: {
        width: '100%',
        alignItems: 'center',
        paddingTop: verticalScale(24),
        paddingBottom: verticalScale(16),
    },
    circularImageWrapper: {
        width: moderateScale(120),
        height: moderateScale(120),
        borderRadius: moderateScale(60),
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    leagueImage: {
        width: moderateScale(90),
        height: moderateScale(90),
    },
    badgeRow: {
        position: 'absolute',
        top: scale(12),
        left: scale(12),
        right: scale(12),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderRadius: moderateScale(12),
    },
    statusText: {
        fontSize: scaleFont(12),
        fontWeight: '600',
        marginLeft: scale(4),
    },
    favouriteButton: {
        width: moderateScale(40),
        height: moderateScale(40),
        borderRadius: moderateScale(20),
        justifyContent: 'center',
        alignItems: 'center',
    },
    leagueInfo: {
        padding: scale(16),
        alignItems: 'center',
    },
    leagueName: {
        fontSize: scaleFont(20),
        fontWeight: '700',
        marginBottom: verticalScale(8),
        textAlign: 'center',
    },
    leagueMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    sportBadge: {
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: moderateScale(8),
        marginBottom: verticalScale(8),
        alignSelf: 'center',
    },
    sportText: {
        fontSize: scaleFont(13),
        fontWeight: '600',
    },
    leagueAlt: {
        fontSize: scaleFont(14),
        fontWeight: '400',
        textAlign: 'center',
    },
    sectionHeader: {
        paddingHorizontal: scale(24),
        paddingTop: verticalScale(16),
        paddingBottom: verticalScale(12),
    },
    sectionTitle: {
        fontSize: scaleFont(22),
        fontWeight: '700',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(60),
    },
    emptyText: {
        fontSize: scaleFont(16),
        marginTop: verticalScale(16),
    },
});
