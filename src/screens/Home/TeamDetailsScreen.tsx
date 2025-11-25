import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';
import { getPlayersByTeam } from '../../api/client';
import { Player } from '../../types';

export const TeamDetailsScreen: React.FC<{ navigation: any; route: any }> = ({
    navigation,
    route,
}) => {
    const { team } = route.params;
    const { theme } = useTheme();
    const [activeTab, setActiveTab] = useState<'overview' | 'players'>('overview');
    const [players, setPlayers] = useState<Player[]>([]);
    const [loadingPlayers, setLoadingPlayers] = useState(false);
    const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (activeTab === 'players' && players.length === 0) {
            fetchPlayers();
        }
    }, [activeTab]);

    const fetchPlayers = async () => {
        try {
            setLoadingPlayers(true);
            const playerData = await getPlayersByTeam(team.idTeam);
            setPlayers(playerData);
        } catch (error) {
            console.error('Error fetching players:', error);
        } finally {
            setLoadingPlayers(false);
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Icon name="arrow-left" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.primary }]}>Sportify</Text>
            </View>

            {/* Team Header */}
            <View style={styles.teamHeader}>
                <Text style={[styles.teamName, { color: theme.colors.text }]}>
                    {team.strTeam}
                </Text>
                <View style={styles.locationRow}>
                    <Icon name="map-marker" size={16} color={theme.colors.textSecondary} />
                    <Text style={[styles.locationText, { color: theme.colors.textSecondary }]}>
                        {team.strCountry || 'England'}
                    </Text>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        activeTab === 'overview' && [styles.activeTab, { backgroundColor: theme.colors.primary }]
                    ]}
                    onPress={() => setActiveTab('overview')}
                >
                    <Icon
                        name="home"
                        size={18}
                        color={activeTab === 'overview' ? '#000000' : theme.colors.text}
                    />
                    <Text
                        style={[
                            styles.tabText,
                            { color: activeTab === 'overview' ? '#000000' : theme.colors.text }
                        ]}
                    >
                        Overview
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        activeTab === 'players' && [styles.activeTab, { backgroundColor: theme.colors.primary }]
                    ]}
                    onPress={() => setActiveTab('players')}
                >
                    <Icon
                        name="account-multiple"
                        size={18}
                        color={activeTab === 'players' ? '#000000' : theme.colors.text}
                    />
                    <Text
                        style={[
                            styles.tabText,
                            { color: activeTab === 'players' ? '#000000' : theme.colors.text }
                        ]}
                    >
                        Players
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            {activeTab === 'overview' && (
                <View style={styles.content}>
                    {/* About Section */}
                    <View style={styles.section}>
                        <View style={[styles.sectionHeader, { backgroundColor: theme.colors.card }]}>
                            <Icon name="information" size={20} color={theme.colors.primary} />
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                About
                            </Text>
                        </View>
                        <Text style={[styles.aboutText, { color: theme.colors.textSecondary }]}>
                            {team.strDescriptionEN || `${team.strTeam} is a professional football club based in ${team.strCountry || 'England'}, competing in the Premier League, the top tier of English football.`}
                        </Text>
                    </View>

                    {/* Info Grid */}
                    <View style={styles.infoGrid}>
                        <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                            <Icon name="calendar-blank" size={24} color={theme.colors.primary} />
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Established
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                {team.intFormedYear || '1892'}
                            </Text>
                        </View>

                        <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                            <Icon name="stadium" size={24} color={theme.colors.primary} />
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Stadium
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]} numberOfLines={1}>
                                {team.strStadium || 'Stadium'}
                            </Text>
                        </View>

                        <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                            <Icon name="earth" size={24} color={theme.colors.primary} />
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Country
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                {team.strCountry || 'England'}
                            </Text>
                        </View>

                        <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                            <Icon name="account-group" size={24} color={theme.colors.primary} />
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Squad Size
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                6
                            </Text>
                        </View>
                    </View>

                    {/* Stadium Details */}
                    {team.strStadium && (
                        <View style={styles.section}>
                            <View style={[styles.sectionHeader, { backgroundColor: theme.colors.card }]}>
                                <Icon name="home" size={20} color={theme.colors.primary} />
                                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                    Stadium Details
                                </Text>
                            </View>
                            <View style={[styles.stadiumCard, { backgroundColor: theme.colors.card }]}>
                                <View style={styles.stadiumRow}>
                                    <Text style={[styles.stadiumLabel, { color: theme.colors.textSecondary }]}>
                                        Capacity
                                    </Text>
                                    <Text style={[styles.stadiumValue, { color: theme.colors.text }]}>
                                        {team.intStadiumCapacity || '60338'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    )}

                    {/* Connect Section */}
                    <View style={styles.section}>
                        <View style={[styles.sectionHeader, { backgroundColor: theme.colors.card }]}>
                            <Icon name="link" size={20} color={theme.colors.primary} />
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                Connect
                            </Text>
                        </View>

                        {team.strWebsite && (
                            <TouchableOpacity style={[styles.connectItem, { backgroundColor: theme.colors.card }]}>
                                <Text style={[styles.connectLabel, { color: theme.colors.text }]}>
                                    Official Website
                                </Text>
                                <Icon name="chevron-right" size={20} color={theme.colors.primary} />
                            </TouchableOpacity>
                        )}

                        {team.strFacebook && (
                            <TouchableOpacity style={[styles.connectItem, { backgroundColor: theme.colors.card }]}>
                                <View style={styles.connectLeft}>
                                    <Text style={[styles.connectLabel, { color: theme.colors.text }]}>
                                        Facebook
                                    </Text>
                                    <Text style={[styles.connectValue, { color: theme.colors.primary }]}>
                                        @www.facebook.com/Arsenal
                                    </Text>
                                </View>
                                <Icon name="chevron-right" size={20} color={theme.colors.textLight} />
                            </TouchableOpacity>
                        )}

                        {team.strTwitter && (
                            <TouchableOpacity style={[styles.connectItem, { backgroundColor: theme.colors.card }]}>
                                <View style={styles.connectLeft}>
                                    <Text style={[styles.connectLabel, { color: theme.colors.text }]}>
                                        Twitter
                                    </Text>
                                    <Text style={[styles.connectValue, { color: theme.colors.primary }]}>
                                        @twitter.com/arsenal
                                    </Text>
                                </View>
                                <Icon name="chevron-right" size={20} color={theme.colors.textLight} />
                            </TouchableOpacity>
                        )}

                        {team.strInstagram && (
                            <TouchableOpacity style={[styles.connectItem, { backgroundColor: theme.colors.card }]}>
                                <View style={styles.connectLeft}>
                                    <Text style={[styles.connectLabel, { color: theme.colors.text }]}>
                                        Instagram
                                    </Text>
                                    <Text style={[styles.connectValue, { color: theme.colors.primary }]}>
                                        @instagram.com/arsenal
                                    </Text>
                                </View>
                                <Icon name="chevron-right" size={20} color={theme.colors.textLight} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            )}

            {/* Players Tab Content */}
            {activeTab === 'players' && (
                <View style={styles.content}>
                    {loadingPlayers ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={theme.colors.primary} />
                            <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
                                Loading players...
                            </Text>
                        </View>
                    ) : players.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Icon name="account-off" size={64} color={theme.colors.textSecondary} />
                            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                                No players found for this team
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.playersGrid}>
                            {players.map((player) => {
                                console.log('Player:', player.strPlayer, 'Image URL:', player.strCutout || player.strThumb);
                                return (
                                    <View key={player.idPlayer} style={[styles.playerCard, { backgroundColor: theme.colors.card }]}>
                                        {/* Player Image */}
                                        <View style={styles.playerImageContainer}>
                                            {(player.strCutout || player.strThumb) && !imageErrors[player.idPlayer] ? (
                                                <Image
                                                    source={{
                                                        uri: player.strCutout || player.strThumb
                                                    }}
                                                    style={styles.playerImage}
                                                    resizeMode="contain"
                                                    onError={() => {
                                                        console.log('Image failed for:', player.strPlayer);
                                                        setImageErrors(prev => ({ ...prev, [player.idPlayer]: true }));
                                                    }}
                                                />
                                            ) : (
                                                <View style={styles.playerImagePlaceholder}>
                                                    <Icon name="account" size={48} color={theme.colors.textSecondary} />
                                                </View>
                                            )}
                                            {player.strNumber && (
                                                <View style={[styles.playerNumber, { backgroundColor: theme.colors.primary }]}>
                                                    <Text style={styles.playerNumberText}>{player.strNumber}</Text>
                                                </View>
                                            )}
                                        </View>

                                        {/* Player Info */}
                                        <View style={styles.playerInfo}>
                                            <Text style={[styles.playerName, { color: theme.colors.text }]} numberOfLines={1}>
                                                {player.strPlayer}
                                            </Text>
                                            {player.strPosition && (
                                                <View style={styles.playerPosition}>
                                                    <Icon name="shield-account" size={14} color={theme.colors.primary} />
                                                    <Text style={[styles.playerPositionText, { color: theme.colors.textSecondary }]}>
                                                        {player.strPosition}
                                                    </Text>
                                                </View>
                                            )}
                                            {player.strNationality && (
                                                <View style={styles.playerNationality}>
                                                    <Icon name="flag" size={14} color={theme.colors.textSecondary} />
                                                    <Text style={[styles.playerNationalityText, { color: theme.colors.textSecondary }]} numberOfLines={1}>
                                                        {player.strNationality}
                                                    </Text>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                )
                            })}
                        </View>
                    )}
                </View>
            )}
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
        justifyContent: 'space-between',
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
    teamHeader: {
        paddingHorizontal: scale(24),
        paddingBottom: verticalScale(16),
    },
    teamName: {
        fontSize: scaleFont(28),
        fontWeight: '700',
        marginBottom: verticalScale(8),
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(4),
    },
    locationText: {
        fontSize: scaleFont(14),
        marginLeft: scale(4),
    },
    tabsContainer: {
        flexDirection: 'row',
        gap: scale(12),
        paddingHorizontal: scale(24),
        marginBottom: verticalScale(24),
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: scale(8),
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(16),
        borderRadius: moderateScale(24),
    },
    activeTab: {
        // backgroundColor set dynamically
    },
    tabText: {
        fontSize: scaleFont(14),
        fontWeight: '600',
    },
    content: {
        paddingHorizontal: scale(24),
        paddingBottom: verticalScale(24),
    },
    section: {
        marginBottom: verticalScale(24),
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(8),
        padding: scale(12),
        borderRadius: moderateScale(8),
        marginBottom: verticalScale(12),
    },
    sectionTitle: {
        fontSize: scaleFont(16),
        fontWeight: '600',
    },
    aboutText: {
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
        fontSize: scaleFont(16),
        fontWeight: '700',
        marginTop: verticalScale(4),
    },
    stadiumCard: {
        padding: scale(16),
        borderRadius: moderateScale(12),
    },
    stadiumRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    stadiumLabel: {
        fontSize: scaleFont(14),
    },
    stadiumValue: {
        fontSize: scaleFont(16),
        fontWeight: '600',
    },
    connectItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    connectLeft: {
        flex: 1,
    },
    connectLabel: {
        fontSize: scaleFont(14),
        fontWeight: '500',
        marginBottom: verticalScale(4),
    },
    connectValue: {
        fontSize: scaleFont(12),
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: verticalScale(60),
    },
    loadingText: {
        fontSize: scaleFont(14),
        marginTop: verticalScale(16),
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: verticalScale(60),
    },
    emptyText: {
        fontSize: scaleFont(16),
        marginTop: verticalScale(16),
        textAlign: 'center',
    },
    playersGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    playerCard: {
        width: '48%',
        borderRadius: moderateScale(16),
        padding: scale(12),
        marginBottom: verticalScale(16),
        alignItems: 'center',
    },
    playerImageContainer: {
        width: '100%',
        height: verticalScale(120),
        position: 'relative',
        marginBottom: verticalScale(12),
        justifyContent: 'center',
        alignItems: 'center',
    },
    playerImage: {
        width: '100%',
        height: '100%',
    },
    playerImagePlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: moderateScale(12),
    },
    playerNumber: {
        position: 'absolute',
        top: scale(8),
        right: scale(8),
        width: moderateScale(28),
        height: moderateScale(28),
        borderRadius: moderateScale(14),
        justifyContent: 'center',
        alignItems: 'center',
    },
    playerNumberText: {
        fontSize: scaleFont(12),
        fontWeight: '700',
        color: '#000000',
    },
    playerInfo: {
        width: '100%',
        alignItems: 'center',
    },
    playerName: {
        fontSize: scaleFont(14),
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: verticalScale(6),
    },
    playerPosition: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(4),
        marginBottom: verticalScale(4),
    },
    playerPositionText: {
        fontSize: scaleFont(12),
    },
    playerNationality: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(4),
    },
    playerNationalityText: {
        fontSize: scaleFont(11),
    },
});
