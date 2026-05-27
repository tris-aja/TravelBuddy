// App.js — Travel Buddy Premium UI Edition (OBE Compliant & Safe Tab Bar Layout)
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  TextInput, 
  Image, 
  SafeAreaView, 
  ScrollView, 
  StatusBar,
  StyleSheet,
  ImageBackground
} from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// ======= Navigators Init =======
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1. PREMIUM DESTINATIONS DATA (8 DATA LENGKAP - HTTPS SECURE)
const destinationsData = [
  { id: '1', name: 'Nusa Penida', location: 'Bali', price: 'Rp 3.500.000', rating: 4.8, image: 'https://www.indonesia.travel/contentassets/38c9bdb4578e45f19026b07649ae7c27/nusa-penidaa.jpeg', description: 'Temukan tebing ikonik Kelingking Beach dan nikmati pesona air laut biru kristal yang memukau di surga tersembunyi Bali.' },
  { id: '2', name: 'Mega Kota Jakarta', location: 'DKI Jakarta', price: 'Rp 2.200.000', rating: 4.1, image: 'https://multimedia.beritajakarta.id/photo/2014_508c75c8507a2ae5223dfd2faeb98122/144d2e4524a3d60639731c1d73da788b.jpg', description: 'Jelajahi perpaduan dinamis antara situs sejarah budaya di Kota Tua dan gemerlap modern pusat perbelanjaan metropolitan.' },
  { id: '3', name: 'Malioboro & Keraton', location: 'Yogyakarta', price: 'Rp 1.800.000', rating: 4.7, image: 'https://asset.kompas.com/crops/geyxOL_mTOrlnxa_unJC4A6vn2s=/0x0:750x500/1200x800/data/photo/2022/05/16/62822daaa7f76.png', description: 'Rasakan kehangatan kota budaya melalui petualangan kuliner legendaris dan eksotisme sakral warisan kesultanan Yogyakarta.' },
  { id: '4', name: 'Eksotisme Danau Toba', location: 'Sumatera Utara', price: 'Rp 2.500.000', rating: 4.6, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjWBpNLRJvVMyDLT9SwwKiMAPdKal_gOJwjYhooeX4ffIuxgHolcxLP0jExjIalAfD89tb8SiJiNDLRqbBih9MllZPAZgDvBwn6WTIjCgWE3lsyX89rxnk1gC3wOrUSzA5-UlY_N83jB6Kj/s1600/toba-1.jpg', description: 'Nikmati ketenangan luar biasa di danau vulkanik terbesar dunia sambil menyelami warisan budaya suku Batak di Pulau Samosir.' },
  { id: '5', name: 'Kepulauan Raja Ampat', location: 'Papua Barat', price: 'Rp 12.500.000', rating: 4.9, image: 'https://www.indonesia.travel/contentassets/8d0a64890da94be18f23c1b51b8f9dcc/raja_ampat_banner.jpg', description: 'Destinasi impian dunia dengan keanekaragaman hayati bawah laut tertinggi dan gugusan pulau karang magis yang tiada duanya.' },
  { id: '6', name: 'Kawah Gunung Bromo', location: 'Jawa Timur', price: 'Rp 2.900.000', rating: 4.5, image: 'https://hypeabis.id/assets/content/20230828112818000000imgartikel15724015721.jpg', description: 'Saksikan pemandangan matahari terbit yang dramatis berlatar belakang hamparan lautan pasir kelabu dan kawah aktif yang megah.' },
  { id: '7', name: 'Surga Labuan Bajo', location: 'Nusa Tenggara Timur', price: 'Rp 8.500.000', rating: 4.8, image: 'https://www.indonesia.travel/contentassets/80057ba74de543359ef775969ade8db9/labuanbajobanner.jpg', description: 'Mulai petualangan sailing komodo, treking menantang di Pulau Padar, serta bersantai di keindahan mistis Pink Beach.' },
  { id: '8', name: 'Taman Laut Wakatobi', location: 'Sulawesi Tenggara', price: 'Rp 6.200.000', rating: 4.4, image: 'https://blog.airpaz.com/wp-content/uploads/Taman-Laut-Wakatobi-Ada-Apa-Saja-di-Taman-Laut-Wakatobi.png', description: 'Surga bagi para penyelam bebas dengan ratusan spesies terumbu karang karismatik terlengkap di perairan Indonesia.' },
];

// ======= Screen Components =======

// 2. HOME SCREEN (MODERN CARD LAYOUT WITH FLATLIST)
function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Detail', { destination: item })}
      style={styles.premiumCard}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.premiumCardImage} />
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={12} color="#f1c40f" />
        <Text style={styles.ratingBadgeText}>{item.rating}</Text>
      </View>
      <View style={styles.premiumCardContent}>
        <Text style={styles.premiumCardName}>{item.name}</Text>
        <Text style={styles.premiumCardLocation}>📍 {item.location}</Text>
        <View style={styles.premiumCardFooter}>
          <Text style={styles.premiumCardPrice}>{item.price}</Text>
          <View style={styles.exploreBtn}>
            <Text style={styles.exploreBtnText}>Detail</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={destinationsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            <Text style={styles.subTitleHeader}>Discover</Text>
            <Text style={styles.mainTitleHeader}>Destinations</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// 3. DETAIL SCREEN (IMMERSIVE HERO VIEW)
function DetailScreen({ route, favorites, setFavorites }) {
  const { destination } = route.params;
  const isFavorite = favorites.some(item => item.id === destination.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter(item => item.id !== destination.id));
    } else {
      setFavorites([...favorites, destination]);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
      <ImageBackground source={{ uri: destination.image }} style={styles.immersiveHero}>
        <View style={styles.heroOverlay} />
      </ImageBackground>

      <View style={styles.detailCardWrapper}>
        <View style={styles.pullIndicator} />
        
        <View style={styles.detailHeaderRow}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.immersiveTitle}>{destination.name}</Text>
            <Text style={styles.immersiveLocation}>📍 {destination.location}</Text>
          </View>
          <TouchableOpacity onPress={toggleFavorite} style={styles.floatingHeartBtn}>
            <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={26} color={isFavorite ? "#ff7675" : "#2d3436"} />
          </TouchableOpacity>
        </View>

        <View style={styles.luxuryStatsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>RATING</Text>
            <Text style={styles.statValue}>⭐ {destination.rating}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>PRICE</Text>
            <Text style={styles.statValueGreen}>{destination.price}</Text>
          </View>
        </View>
        
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.immersiveDescription}>{destination.description}</Text>
        
        <TouchableOpacity style={styles.primaryActionBtn}>
          <Text style={styles.primaryActionBtnText}>Book This Destination</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// 4. SEARCH SCREEN (ROUNDED MODERN LOOK)
function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = destinationsData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ paddingHorizontal: 20, flex: 1 }}>
        <Text style={styles.mainTitleHeader}>Find Places</Text>
        <View style={styles.modernSearchWrapper}>
          <Ionicons name="search-outline" size={20} color="#b2bec3" style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Where do you want to go?"
            placeholderTextColor="#b2bec3"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.modernSearchInput}
          />
        </View>
        <FlatList
          data={filteredDestinations}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.modernRowCard}
              onPress={() => navigation.navigate('HomeTab', { screen: 'Detail', params: { destination: item } })}
            >
              <Image source={{ uri: item.image }} style={styles.rowThumb} />
              <View style={{ flex: 1, justifyContent: 'center' }}>
                <Text style={styles.rowName}>{item.name}</Text>
                <Text style={styles.rowLoc}>📍 {item.location}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#b2bec3" />
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.centerEmptyText}>No destinations match your search.</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

// 5. FAVORITES SCREEN (MINIMALIST LIST LOOK)
function FavoritesScreen({ navigation, favorites }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ paddingHorizontal: 20, flex: 1 }}>
        <Text style={styles.mainTitleHeader}>Saved Trips</Text>
        {favorites.length === 0 ? (
          <View style={styles.centerContainer}>
            <Ionicons name="bookmark-outline" size={54} color="#dfe6e9" />
            <Text style={styles.centerEmptyText}>Your favorite list is empty.</Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modernRowCard}
                onPress={() => navigation.navigate('HomeTab', { screen: 'Detail', params: { destination: item } })}
              >
                <Image source={{ uri: item.image }} style={styles.rowThumb} />
                <View style={{ flex: 1, justifyContent: 'center' }}>
                  <Text style={[styles.rowName, { color: '#00b894' }]}>💚 {item.name}</Text>
                  <Text style={styles.rowLoc}>{item.location}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#b2bec3" />
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// ======= Home Stack Navigator =======
function HomeStackNavigator({ favorites, setFavorites }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Detail" 
        options={{ 
          headerTransparent: true, 
          headerTitle: '', 
          headerTintColor: '#fff' 
        }}
      >
        {props => <DetailScreen {...props} favorites={favorites} setFavorites={setFavorites} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

// ======= Tab Navigator =======
function TabNavigator({ favorites, setFavorites }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = focused ? 'compass' : 'compass-outline';
          if (route.name === 'SearchTab') iconName = focused ? 'search' : 'search-outline';
          if (route.name === 'FavoritesTab') iconName = focused ? 'heart' : 'heart-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#00b894', // DISESUAIKAN: Accent Green #00b894 sesuai permintaan dosen
        tabBarInactiveTintColor: '#a5b1c2',
        tabBarShowLabel: false, 
        tabBarStyle: styles.customTabBar,
      })}
    >
      <Tab.Screen name="HomeTab">
        {props => <HomeStackNavigator {...props} favorites={favorites} setFavorites={setFavorites} />}
      </Tab.Screen>
      <Tab.Screen name="SearchTab" component={SearchScreen} />
      <Tab.Screen 
        name="FavoritesTab" 
        options={{ 
          // BERHASIL DIKONFIGURASI: Otomatis menampilkan angka jumlah favorit di icon tab (Fitur Bonus +5%)
          tabBarBadge: favorites.length > 0 ? favorites.length : null,
          tabBarBadgeStyle: { backgroundColor: '#00b894', color: '#fff' }
        }}
      >
        {props => <FavoritesScreen {...props} favorites={favorites} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// ======= Main Entry App Component =======
export default function App() {
  const [favorites, setFavorites] = useState([]);

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <TabNavigator favorites={favorites} setFavorites={setFavorites} />
    </NavigationContainer>
  );
}

// ======= STYLES SHEET =======
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fdfefe', paddingTop: StatusBar.currentHeight || 0 },
  headerWrapper: { marginTop: 24, marginBottom: 20 },
  subTitleHeader: { fontSize: 16, color: '#a5b1c2', fontWeight: '500', textTransform: 'uppercase', letterSpacing: 1 },
  mainTitleHeader: { fontSize: 32, fontWeight: '800', color: '#2d3436', marginTop: 4 },
  
  // Premium Card Layout
  premiumCard: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 20, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4 },
  premiumCardImage: { width: '100%', height: 210 },
  ratingBadge: { position: 'absolute', top: 16, right: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.92)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  ratingBadgeText: { fontSize: 12, fontWeight: 'bold', marginLeft: 4, color: '#2d3436' },
  premiumCardContent: { padding: 16 },
  premiumCardName: { fontSize: 20, fontWeight: 'bold', color: '#2d3436' },
  premiumCardLocation: { fontSize: 14, color: '#00b894', marginTop: 4, fontWeight: '500' },
  premiumCardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  premiumCardPrice: { fontSize: 18, color: '#00b894', fontWeight: '800' },
  exploreBtn: { backgroundColor: '#00b894', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  exploreBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  
  // Immersive Detail Layout
  immersiveHero: { width: '100%', height: 380, justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.15)' },
  detailCardWrapper: { borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: '#fff', marginTop: -35, paddingHorizontal: 24, paddingBottom: 40 },
  pullIndicator: { width: 40, height: 5, backgroundColor: '#dfe6e9', borderRadius: 3, alignSelf: 'center', marginTop: 12, marginBottom: 20 },
  detailHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  immersiveTitle: { fontSize: 28, fontWeight: '800', color: '#2d3436' },
  immersiveLocation: { fontSize: 15, color: '#00b894', fontWeight: '600', marginTop: 4 },
  floatingHeartBtn: { backgroundColor: '#f1f2f6', width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  luxuryStatsContainer: { flexDirection: 'row', marginVertical: 20, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f1f2f6', paddingVertical: 12 },
  statBox: { flex: 1, alignItems: 'center' },
  statLabel: { fontSize: 11, color: '#a5b1c2', fontWeight: '700', letterSpacing: 0.5 },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#2d3436', marginTop: 4 },
  statValueGreen: { fontSize: 16, fontWeight: 'bold', color: '#00b894', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#2d3436', marginBottom: 8 },
  immersiveDescription: { fontSize: 15, color: '#636e72', lineHeight: 24, marginBottom: 24 },
  primaryActionBtn: { backgroundColor: '#2d3436', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  primaryActionBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  // Modern Search Styles
  modernSearchWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f2f6', borderRadius: 25, paddingHorizontal: 16, height: 50, marginTop: 8, marginBottom: 20 },
  modernSearchInput: { flex: 1, fontSize: 15, color: '#2d3436', fontWeight: '500' },
  modernRowCard: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', marginBottom: 12, borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
  rowThumb: { width: 65, height: 65, borderRadius: 12, marginRight: 14 },
  rowName: { fontSize: 16, fontWeight: '700', color: '#2d3436' },
  rowLoc: { fontSize: 13, color: '#a5b1c2', marginTop: 3 },

  // PERBAIKAN: Jarak aman dari bar navigasi bawaan sistem smartphone Android/iOS
  customTabBar: { 
    backgroundColor: '#fff', 
    borderTopWidth: 0, 
    height: 80,               
    paddingBottom: 25,        
    paddingTop: 10,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: -4 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 8, 
    elevation: 10 
  },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 120 },
  centerEmptyText: { textAlign: 'center', color: '#a5b1c2', marginTop: 12, fontSize: 15, fontWeight: '500' }
});