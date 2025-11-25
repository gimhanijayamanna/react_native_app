import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavourite, removeFavourite } from '../../store/slices/favouriteSlice';
import { AppDispatch, RootState } from '../../store';
import { useTheme } from '../../context/ThemeContext';
import { Sport, League, Team } from '../../types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';
import { fetchTeamsByLeague } from '../../store/slices/sportsSlice';

export const DetailsScreen: React.FC<{ navigation: any; route: any }> = ({
    navigation,
    route,
}) => {
    const { league, sport } = route.params as { league?: League; sport?: Sport };
    const dispatch = useDispatch<AppDispatch>();
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const teams = useSelector((state: RootState) => state.sports.teams);
    const loading = useSelector((state: RootState) => state.sports.loading);
    const { theme } = useTheme();

    const [isFavourite, setIsFavourite] = useState(false);

    const item = league || sport;
    const itemId = league ? league.idLeague : sport ? sport.idSport : '';
    const itemName = league ? league.strLeague : sport ? sport.strSport : '';
    const itemImage = league ? league.strBadge : sport?.strSportThumb;

    useEffect(() => {
        if (league) {
            const exists = favourites.some(
                (item) => 'idLeague' in item && item.idLeague === league.idLeague
            );
            setIsFavourite(exists);
            // Fetch teams for the league
            dispatch(fetchTeamsByLeague(league.strLeague));
        } else if (sport) {
            const exists = favourites.some(
                (item) => 'idSport' in item && item.idSport === sport.idSport
            );
            setIsFavourite(exists);
        }
    }, [favourites, league, sport]);

    const toggleFavourite = () => {
        if (isFavourite) {
            dispatch(removeFavourite(itemId));
        } else {
            if (item) {
                dispatch(addFavourite(item));
            }
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleTeamPress = (team: Team) => {
        navigation.navigate('TeamDetails', { team });
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Icon name="arrow-left" size={24} color={theme.colors.text} />
                </TouchableOpacity>
            </View>

            <View style={styles.heroSection}>
                <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary }]}>
                    {itemImage ? (
                        <Image
                            source={{ uri: itemImage }}
                            style={styles.leagueImage}
                            resizeMode="contain"
                        />
                    ) : (
                        <Icon name="trophy" size={60} color="#000000" />
                    )}
                </View>

                <Text style={[styles.leagueName, { color: theme.colors.text }]}>
                    {itemName}
                </Text>

                {league && (
                    <View style={styles.metaRow}>
                        <Text style={[styles.sportType, { color: theme.colors.textSecondary }]}>
                            {league.strSport}
                        </Text>
                        {league.status && (
                            <>
                                <Text style={[styles.dot, { color: theme.colors.textSecondary }]}>•</Text>
                                <View style={[
                                    styles.statusBadge,
                                    {
                                        backgroundColor: league.status === 'Popular'
                                            ? '#FFA50020'
                                            : league.status === 'Trending'
                                                ? '#FF634720'
                                                : '#A4C63920'
                                    }
                                ]}>
                                    <Icon
                                        name={league.status === 'Popular' ? 'star' : league.status === 'Trending' ? 'trending-up' : 'check-circle'}
                                        size={12}
                                        color={league.status === 'Popular' ? '#FFA500' : league.status === 'Trending' ? '#FF6347' : theme.colors.primary}
                                    />
                                    <Text style={[
                                        styles.statusText,
                                        {
                                            color: league.status === 'Popular'
                                                ? '#FFA500'
                                                : league.status === 'Trending'
                                                    ? '#FF6347'
                                                    : theme.colors.primary
                                        }
                                    ]}>
                                        {league.status}
                                    </Text>
                                </View>
                            </>
                        )}
                    </View>
                )}
            </View>

            <View style={styles.content}>
                {league && league.strDescriptionEN && (
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            About
                        </Text>
                        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
                            {league.strDescriptionEN}
                        </Text>
                    </View>
                )}

                {league && (
                    <View style={styles.infoGrid}>
                        {league.strCountry && (
                            <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                                <Icon name="map-marker" size={24} color={theme.colors.primary} />
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Country
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                    {league.strCountry}
                                </Text>
                            </View>
                        )}

                        {league.intFormedYear && (
                            <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                                <Icon name="calendar" size={24} color={theme.colors.primary} />
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Established
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                    {league.intFormedYear}
                                </Text>
                            </View>
                        )}

                        {league.strCurrentSeason && (
                            <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                                <Icon name="trophy" size={24} color={theme.colors.primary} />
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Season
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                    {league.strCurrentSeason}
                                </Text>
                            </View>
                        )}
                    </View>
                )}

                <TouchableOpacity
                    style={[
                        styles.favouriteButton,
                        { backgroundColor: isFavourite ? theme.colors.card : theme.colors.primary }
                    ]}
                    onPress={toggleFavourite}
                >
                    <Icon
                        name={isFavourite ? 'heart' : 'heart'}
                        size={20}
                        color={isFavourite ? theme.colors.primary : theme.colors.background}
                    />
                    <Text
                        style={[
                            styles.favouriteButtonText,
                            { color: isFavourite ? theme.colors.primary : theme.colors.background }
                        ]}
                    >
                        {isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
                    </Text>
                </TouchableOpacity>

                {league && teams.length > 0 && (
                    <View style={styles.teamsSection}>
                        <View style={styles.teamsSectionHeader}>
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                Teams
                            </Text>
                            <Text style={[styles.teamsCount, { color: theme.colors.textSecondary }]}>
                                {teams.length} {teams.length === 1 ? 'team' : 'teams'}
                            </Text>
                        </View>

                        {loading ? (
                            <ActivityIndicator size="large" color={theme.colors.primary} />
                        ) : (
                            teams.map((team) => (
                                <TouchableOpacity
                                    key={team.idTeam}
                                    style={[styles.teamCard, { backgroundColor: theme.colors.card }]}
                                    onPress={() => handleTeamPress(team)}
                                >
                                    <View style={styles.teamLeft}>
                                        {team.strTeamBadge ? (
                                            <Image
                                                source={{ uri: team.strTeamBadge }}
                                                style={styles.teamBadge}
                                                resizeMode="contain"
                                            />
                                        ) : (
                                            <View style={[styles.teamBadgePlaceholder, { backgroundColor: theme.colors.primary }]}>
                                                <Icon name="shield" size={24} color="#000000" />
                                            </View>
                                        )}
                                        <View style={styles.teamInfo}>
                                            <Text style={[styles.teamName, { color: theme.colors.text }]}>
                                                {team.strTeam}
                                            </Text>
                                            {team.strCountry && (
                                                <View style={styles.teamMeta}>
                                                    <Icon name="map-marker" size={12} color={theme.colors.textSecondary} />
                                                    <Text style={[styles.teamMetaText, { color: theme.colors.textSecondary }]}>
                                                        {team.strCountry}
                                                    </Text>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                    <Icon name="chevron-right" size={24} color={theme.colors.textLight} />
                                </TouchableOpacity>
                            ))
                        )}
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: scale(24),
        paddingTop: verticalScale(60),
        paddingBottom: verticalScale(16),
    },
    backButton: {
        width: moderateScale(40),
        height: moderateScale(40),
        borderRadius: moderateScale(20),
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: scaleFont(20),
        fontWeight: '700',
    },
    heroSection: {
        alignItems: 'center',
        paddingTop: verticalScale(16),
        paddingBottom: verticalScale(32),
        paddingHorizontal: scale(24),
    },
    iconContainer: {
        width: moderateScale(120),
        height: moderateScale(120),
        borderRadius: moderateScale(60),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: verticalScale(16),
    },
    leagueImage: {
        width: moderateScale(90),
        height: moderateScale(90),
    },
    leagueName: {
        fontSize: scaleFont(28),
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: verticalScale(8),
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sportType: {
        fontSize: scaleFont(14),
    },
    dot: {
        marginHorizontal: scale(8),
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(4),
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(4),
        borderRadius: moderateScale(12),
    },
    statusText: {
        fontSize: scaleFont(12),
        fontWeight: '600',
        marginLeft: scale(4),
    },
    content: {
        paddingHorizontal: scale(24),
        paddingBottom: verticalScale(24),
    },
    section: {
        marginBottom: verticalScale(24),
    },
    sectionTitle: {
        fontSize: scaleFont(20),
        fontWeight: '700',
        marginBottom: verticalScale(12),
    },
    description: {
        fontSize: scaleFont(14),
        lineHeight: verticalScale(22),
    },
    infoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: verticalScale(24),
    },
    infoCard: {
        width: '48%',
        padding: scale(16),
        borderRadius: moderateScale(12),
        alignItems: 'center',
        marginBottom: verticalScale(12),
    },
    infoLabel: {
        fontSize: scaleFont(12),
        marginTop: verticalScale(8),
    },
    infoValue: {
        fontSize: scaleFont(18),
        fontWeight: '700',
        marginTop: verticalScale(4),
    },
    favouriteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(24),
    },
    favouriteButtonText: {
        fontSize: scaleFont(16),
        fontWeight: '600',
        marginLeft: scale(8),
    },
    teamsSection: {
        marginTop: verticalScale(24),
    },
    teamsSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(16),
    },
    teamsCount: {
        fontSize: scaleFont(14),
        fontWeight: '400',
    },
    teamCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    teamLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    teamBadge: {
        width: moderateScale(48),
        height: moderateScale(48),
    },
    teamBadgePlaceholder: {
        width: moderateScale(48),
        height: moderateScale(48),
        borderRadius: moderateScale(24),
        justifyContent: 'center',
        alignItems: 'center',
    },
    teamInfo: {
        marginLeft: scale(16),
        flex: 1,
    },
    teamName: {
        fontSize: scaleFont(16),
        fontWeight: '600',
        marginBottom: verticalScale(4),
    },
    teamMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    teamMetaText: {
        fontSize: scaleFont(12),
        marginLeft: scale(4),
    },
});
