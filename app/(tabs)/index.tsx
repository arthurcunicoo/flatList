import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  CATEGORIAS,
  FILME_DESTAQUE,
  Filme,
  Categoria,
} from "./filmesData";

export default function IndexScreen() {
  const router = useRouter();

  // Função para navegar até a página dinâmica do filme
  const abrirDetalhesFilme = (filme: Filme) => {
    router.push({
      pathname: "/movie",
      params: {
        id: filme.id,
        titulo: filme.titulo,
        genero: filme.genero,
        cor: filme.cor,
        thumb: filme.thumb,
        backdrop: filme.backdrop,
        sinopse: filme.sinopse,
        ano: filme.ano.toString(),
        duracao: filme.duracao,
        classificacao: filme.classificacao,
        relevancia: filme.relevancia,
        elenco: filme.elenco,
        diretor: filme.diretor,
      },
    });
  };

  // Renderiza cada card de filme na lista horizontal
  const renderCardFilme = ({ item, index }: { item: Filme; index: number }) => (
    <TouchableOpacity
      activeOpacity={0.75}
      style={styles.cardContainer}
      onPress={() => abrirDetalhesFilme(item)}
    >
      <View style={[styles.cardImageWrapper, { backgroundColor: item.cor }]}>
        <Image
          source={{ uri: item.thumb }}
          style={styles.cardImage}
          resizeMode="cover"
        />

        {/* Badge 'N' Netflix */}
        <View style={styles.netflixBadge}>
          <Text style={styles.netflixBadgeText}>N</Text>
        </View>

        {/* Badge Top 10 se aplicável */}
        {item.top10 && (
          <View style={styles.top10Badge}>
            <Text style={styles.top10BadgeText}>TOP 10</Text>
          </View>
        )}
      </View>

      <Text style={styles.cardTitle} numberOfLines={1}>
        {item.titulo}
      </Text>
    </TouchableOpacity>
  );

  // Renderiza uma seção de categoria com seu FlatList horizontal
  const renderCategoria = ({ item }: { item: Categoria }) => (
    <View style={styles.categoriaContainer}>
      <View style={styles.categoriaHeader}>
        <Text style={styles.categoriaTitulo}>{item.titulo}</Text>
        <Ionicons name="chevron-forward" size={16} color="#888" />
      </View>

      <FlatList
        data={item.filmes}
        renderItem={renderCardFilme}
        keyExtractor={(filme) => filme.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalListContent}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header Superior Netflix */}
      <View style={styles.topHeader}>
        <View style={styles.logoRow}>
          <Text style={styles.netflixLogo}>NETFLIX</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="person-circle" size={26} color="#E50914" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categorias Rápidas */}
        <View style={styles.subHeader}>
          <TouchableOpacity>
            <Text style={styles.subHeaderText}>Séries</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={[styles.subHeaderText, styles.subHeaderActive]}>
              Filmes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryDropdown}>
            <Text style={styles.subHeaderText}>Categorias</Text>
            <Ionicons name="chevron-down" size={14} color="#FFF" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Banner de Destaque Hero */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: FILME_DESTAQUE.backdrop }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroGradientOverlay} />

          <View style={styles.heroContent}>
            <View style={styles.heroBadgeRow}>
              <View style={styles.nOriginalBadge}>
                <Text style={styles.nOriginalBadgeLetter}>N</Text>
              </View>
              <Text style={styles.heroBadgeText}>FILME EM DESTAQUE</Text>
            </View>

            <Text style={styles.heroTitle}>{FILME_DESTAQUE.titulo}</Text>
            <Text style={styles.heroGenre}>{FILME_DESTAQUE.genero}</Text>

            {/* Botões de Ação do Hero */}
            <View style={styles.heroActionsRow}>
              <TouchableOpacity style={styles.heroMyListButton}>
                <Ionicons name="add" size={22} color="#FFFFFF" />
                <Text style={styles.heroMyListText}>Minha Lista</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.heroPlayButton}
                activeOpacity={0.8}
                onPress={() => abrirDetalhesFilme(FILME_DESTAQUE)}
              >
                <Ionicons name="play" size={20} color="#000000" />
                <Text style={styles.heroPlayText}>Assistir</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.heroInfoButton}
                onPress={() => abrirDetalhesFilme(FILME_DESTAQUE)}
              >
                <Ionicons name="information-circle-outline" size={22} color="#FFFFFF" />
                <Text style={styles.heroInfoText}>Saiba mais</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Lista de Categorias com FlatLists */}
        <FlatList
          data={CATEGORIAS}
          renderItem={renderCategoria}
          keyExtractor={(cat) => cat.id}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000000",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: "#141414",
  },
  topHeader: {
    backgroundColor: "#000000",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#222222",
  },
  logoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  netflixLogo: {
    color: "#E50914",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 2,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconButton: {
    padding: 4,
  },
  subHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    marginTop: 10,
  },
  subHeaderText: {
    color: "#D2D2D2",
    fontSize: 14,
    fontWeight: "600",
  },
  subHeaderActive: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  categoryDropdown: {
    flexDirection: "row",
    alignItems: "center",
  },
  heroContainer: {
    height: 400,
    width: "100%",
    position: "relative",
    justifyContent: "flex-end",
    marginBottom: 20,
    backgroundColor: "#1a1a2e",
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  heroGradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderBottomWidth: 50,
    borderBottomColor: "#141414",
  },
  heroContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    alignItems: "center",
  },
  heroBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  nOriginalBadge: {
    backgroundColor: "#E50914",
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
    marginRight: 6,
  },
  nOriginalBadgeLetter: {
    color: "#FFF",
    fontWeight: "900",
    fontSize: 10,
  },
  heroBadgeText: {
    color: "#CCCCCC",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 6,
    marginBottom: 4,
  },
  heroGenre: {
    color: "#B3B3B3",
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 14,
  },
  heroActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    width: "100%",
  },
  heroMyListButton: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  heroMyListText: {
    color: "#FFFFFF",
    fontSize: 11,
    marginTop: 3,
    fontWeight: "500",
  },
  heroPlayButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 4,
    gap: 6,
  },
  heroPlayText: {
    color: "#000000",
    fontSize: 15,
    fontWeight: "700",
  },
  heroInfoButton: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  heroInfoText: {
    color: "#FFFFFF",
    fontSize: 11,
    marginTop: 3,
    fontWeight: "500",
  },
  categoriaContainer: {
    marginBottom: 24,
  },
  categoriaHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  categoriaTitulo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  horizontalListContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  cardContainer: {
    width: 120,
  },
  cardImageWrapper: {
    width: 120,
    height: 175,
    borderRadius: 6,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  netflixBadge: {
    position: "absolute",
    top: 6,
    left: 6,
    backgroundColor: "#E50914",
    width: 16,
    height: 16,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  netflixBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  top10Badge: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#E50914",
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
  },
  top10BadgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "800",
  },
  cardTitle: {
    color: "#CCCCCC",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 6,
  },
});
