export interface User {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    token: string;
}

export interface Sport {
    idSport: string;
    strSport: string;
    strFormat: string;
    strSportThumb?: string;
    strSportDescription?: string;
}

export interface Team {
    idTeam: string;
    strTeam: string;
    strTeamBadge?: string;
    strTeamBanner?: string;
    strDescriptionEN?: string;
    strSport?: string;
    intFormedYear?: string;
    strStadium?: string;
    strCountry?: string;
}

export interface Player {
    idPlayer: string;
    strPlayer: string;
    strTeam: string;
    strNationality?: string;
    strPosition?: string;
    strCutout?: string;
    strThumb?: string;
    dateBorn?: string;
    strHeight?: string;
    strWeight?: string;
    strDescriptionEN?: string;
    strNumber?: string;
}

export interface League {
    idLeague: string;
    strLeague: string;
    strSport: string;
    strLeagueAlternate?: string;
    strBadge?: string;
    strLogo?: string;
    strDescriptionEN?: string;
    intFormedYear?: string;
    strCountry?: string;
    strCurrentSeason?: string;
    strWebsite?: string;
    strFacebook?: string;
    strTwitter?: string;
    strYoutube?: string;
    strInstagram?: string;
    status?: 'Popular' | 'Trending' | 'Active';
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

export interface SportsState {
    sports: Sport[];
    leagues: League[];
    teams: Team[];
    selectedSport: Sport | null;
    selectedLeague: League | null;
    selectedTeam: Team | null;
    loading: boolean;
    error: string | null;
}

export interface FavouritesState {
    items: (Sport | League | Team)[];
}
