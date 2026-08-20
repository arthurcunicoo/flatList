import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  FlatList,
  StatusBar,
  Platform,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  findFilmeById,
  getFilmesSemelhantes,
  Filme,
} from "./filmesData";

export default function MovieDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    titulo?: string;
    genero?: string;
    cor?: string;
    thumb?: string;
    backdrop?: string;
    sinopse?: string;
    ano?: string;
    duracao?: string;
    classificacao?: string;
    relevancia?: string;
    elenco?: string;
    diretor?: string;
  }>();

  // Estados interativos
  const [inMyList, setInMyList] = useState(false);
  const [liked, setLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Busca dados completos pelo ID ou usa os parâmetros passados
  const fallbackFilme = findFilmeById(params.id);

  const filme: Filme = {
    id: params.id || fallbackFilme.id,
    titulo: params.titulo || fallbackFilme.titulo,
    genero: params.genero || fallbackFilme.genero,
    cor: params.cor || fallbackFilme.cor,
    thumb: params.thumb || fallbackFilme.thumb,
    backdrop: params.backdrop || fallbackFilme.backdrop,
    sinopse: params.sinopse || fallbackFilme.sinopse,
    ano: params.ano ? parseInt(params.ano, 10) : fallbackFilme.ano,
    duracao: params.duracao || fallbackFilme.duracao,
    classificacao: params.classificacao || fallbackFilme.classificacao,
    relevancia: params.relevancia || fallbackFilme.relevancia,
    elenco: params.elenco || fallbackFilme.elenco,
    diretor: params.diretor || fallbackFilme.diretor,
  };

  const filmesSemelhantes = getFilmesSemelhantes(filme.id);

  const handleTrocarFilme = (novoFilme: Filme) => {
    router.replace({
      pathname: "/movie",
      params: {
        id: novoFilme.id,
        titulo: novoFilme.titulo,
        genero: novoFilme.genero,
        cor: novoFilme.cor,
        thumb: novoFilme.thumb,
        backdrop: novoFilme.backdrop,
        sinopse: novoFilme.sinopse,
        ano: novoFilme.ano.toString(),
        duracao: novoFilme.duracao,
        classificacao: novoFilme.classificacao,
        relevancia: novoFilme.relevancia,
        elenco: novoFilme.elenco,
        diretor: novoFilme.diretor,
      },
    });
  };

  const renderCardSemelhante = ({ item }: { item: Filme }) => (
    <TouchableOpacity
      activeOpacity={0.75}
      style={styles.similarCard}
      onPress={() => handleTrocarFilme(item)}
    >
      <View style={[styles.similarImageWrapper, { backgroundColor: item.cor }]}>
        <Image
          source={{ uri: item.thumb }}
          style={styles.similarImage}
          resizeMode="cover"
        />
        <View style={styles.netflixBadgeMini}>
          <Text style={styles.netflixBadgeMiniText}>N</Text>
        </View>
      </View>
      <Text style={styles.similarTitle} numberOfLines={1}>
        {item.titulo}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header Fixo de Navegação */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerRightIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="tv-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="search" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="person-circle" size={26} color="#E50914" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* Player / Banner Principal */}
        <View style={[styles.videoContainer, { backgroundColor: filme.cor }]}>
          <Image
            source={{ uri: filme.backdrop || filme.thumb }}
            style={styles.videoBackdrop}
            resizeMode="cover"
          />

          {/* Overlay escuro */}
          <View style={styles.videoOverlay} />

          {/* Botão Central de Play Simulado */}
          <TouchableOpacity
            style={styles.centerPlayButton}
            activeOpacity={0.8}
            onPress={() => Alert.alert("Reproduzir", `Iniciando: ${filme.titulo}`)}
          >
            <Ionicons name="play" size={32} color="#FFFFFF" style={{ marginLeft: 3 }} />
          </TouchableOpacity>

          {/* Botão de Mudo no Canto */}
          <TouchableOpacity
            style={styles.muteButton}
            onPress={() => setIsMuted(!isMuted)}
          >
            <Ionicons
              name={isMuted ? "volume-mute" : "volume-high"}
              size={18}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          {/* Barra de Progresso do Vídeo */}
          <View style={styles.videoProgressTrack}>
            <View style={styles.videoProgressBar} />
          </View>
        </View>

        {/* Detalhes e Metadados do Filme */}
        <View style={styles.detailsContainer}>
          {/* Badge Original Netflix */}
          <View style={styles.badgeRow}>
            <View style={styles.nBadge}>
              <Text style={styles.nBadgeText}>N</Text>
            </View>
            <Text style={styles.nBadgeSubtitle}>FILME</Text>
          </View>

          {/* Título Principal */}
          <Text style={styles.movieTitle}>{filme.titulo}</Text>

          {/* Linha de Informações Técnicas */}
          <View style={styles.metaRow}>
            <Text style={styles.matchText}>{filme.relevancia}</Text>
            <Text style={styles.yearText}>{filme.ano}</Text>

            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>{filme.classificacao}</Text>
            </View>

            <Text style={styles.durationText}>{filme.duracao}</Text>

            <View style={styles.hdBadge}>
              <Text style={styles.hdBadgeText}>Ultra HD 4K</Text>
            </View>
          </View>

          {/* Botão Assistir (Principal) */}
          <TouchableOpacity
            style={styles.playButton}
            activeOpacity={0.85}
            onPress={() => Alert.alert("Reproduzir", `Reproduzindo ${filme.titulo}...`)}
          >
            <Ionicons name="play" size={22} color="#000000" />
            <Text style={styles.playButtonText}>Assistir</Text>
          </TouchableOpacity>

          {/* Botão Baixar */}
          <TouchableOpacity
            style={styles.downloadButton}
            activeOpacity={0.85}
            onPress={() => Alert.alert("Download", `Download de ${filme.titulo} iniciado!`)}
          >
            <Ionicons name="download-outline" size={20} color="#FFFFFF" />
            <Text style={styles.downloadButtonText}>Baixar</Text>
          </TouchableOpacity>

          {/* Sinopse Dinâmica */}
          <Text style={styles.synopsisText}>{filme.sinopse}</Text>

          {/* Gênero, Elenco e Direção */}
          <View style={styles.creditsSection}>
            <Text style={styles.creditItem}>
              <Text style={styles.creditLabel}>Gênero: </Text>
              <Text style={styles.creditValue}>{filme.genero}</Text>
            </Text>
            <Text style={styles.creditItem}>
              <Text style={styles.creditLabel}>Elenco: </Text>
              <Text style={styles.creditValue}>{filme.elenco}</Text>
            </Text>
            <Text style={styles.creditItem}>
              <Text style={styles.creditLabel}>Direção: </Text>
              <Text style={styles.creditValue}>{filme.diretor}</Text>
            </Text>
          </View>

          {/* Linha de Ações Rápidas (Minha Lista, Classificar, Compartilhar) */}
          <View style={styles.actionsBar}>
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => setInMyList(!inMyList)}
            >
              <Ionicons
                name={inMyList ? "checkmark" : "add"}
                size={26}
                color={inMyList ? "#E50914" : "#FFFFFF"}
              />
              <Text
                style={[
                  styles.actionItemText,
                  inMyList && { color: "#E50914", fontWeight: "700" },
                ]}
              >
                Minha Lista
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => setLiked(!liked)}
            >
              <Ionicons
                name={liked ? "thumbs-up" : "thumbs-up-outline"}
                size={24}
                color={liked ? "#E50914" : "#FFFFFF"}
              />
              <Text
                style={[
                  styles.actionItemText,
                  liked && { color: "#E50914", fontWeight: "700" },
                ]}
              >
                Classificar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() =>
                Alert.alert("Compartilhar", `Link para ${filme.titulo} copiado!`)
              }
            >
              <Ionicons name="share-social-outline" size={24} color="#FFFFFF" />
              <Text style={styles.actionItemText}>Compartilhar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Seção Títulos Semelhantes */}
          <View style={styles.similarSection}>
            <Text style={styles.similarSectionTitle}>Títulos semelhantes</Text>

            <FlatList
              data={filmesSemelhantes}
              renderItem={renderCardSemelhante}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10, paddingTop: 10 }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#141414",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: "#141414",
  },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#141414",
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerRightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },
  videoContainer: {
    width: "100%",
    height: 230,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  videoBackdrop: {
    width: "100%",
    height: "100%",
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  centerPlayButton: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(0,0,0,0.65)",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  muteButton: {
    position: "absolute",
    bottom: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  videoProgressTrack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  videoProgressBar: {
    width: "35%",
    height: "100%",
    backgroundColor: "#E50914",
  },
  detailsContainer: {
    padding: 16,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  nBadge: {
    backgroundColor: "#E50914",
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
    marginRight: 6,
  },
  nBadgeText: {
    color: "#FFF",
    fontWeight: "900",
    fontSize: 10,
  },
  nBadgeSubtitle: {
    color: "#AAAAAA",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  movieTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  matchText: {
    color: "#46d369",
    fontWeight: "800",
    fontSize: 13,
  },
  yearText: {
    color: "#A0A0A0",
    fontSize: 13,
    fontWeight: "500",
  },
  ratingBadge: {
    backgroundColor: "#333333",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  durationText: {
    color: "#A0A0A0",
    fontSize: 13,
    fontWeight: "500",
  },
  hdBadge: {
    borderWidth: 1,
    borderColor: "#666666",
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
  },
  hdBadgeText: {
    color: "#CCCCCC",
    fontSize: 10,
    fontWeight: "700",
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 11,
    borderRadius: 4,
    gap: 8,
    marginBottom: 10,
  },
  playButtonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "800",
  },
  downloadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2B2B2B",
    paddingVertical: 11,
    borderRadius: 4,
    gap: 8,
    marginBottom: 16,
  },
  downloadButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  synopsisText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400",
    marginBottom: 14,
  },
  creditsSection: {
    marginBottom: 18,
    gap: 4,
  },
  creditItem: {
    fontSize: 12,
    lineHeight: 18,
  },
  creditLabel: {
    color: "#777777",
    fontWeight: "500",
  },
  creditValue: {
    color: "#BBBBBB",
    fontWeight: "500",
  },
  actionsBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 12,
  },
  actionItem: {
    alignItems: "center",
    gap: 6,
    minWidth: 80,
  },
  actionItemText: {
    color: "#AAAAAA",
    fontSize: 11,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#262626",
    marginVertical: 16,
  },
  similarSection: {
    marginTop: 4,
  },
  similarSectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 4,
  },
  similarCard: {
    width: 110,
  },
  similarImageWrapper: {
    width: 110,
    height: 160,
    borderRadius: 4,
    overflow: "hidden",
    position: "relative",
  },
  similarImage: {
    width: "100%",
    height: "100%",
  },
  netflixBadgeMini: {
    position: "absolute",
    top: 4,
    left: 4,
    backgroundColor: "#E50914",
    width: 14,
    height: 14,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  netflixBadgeMiniText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },
  similarTitle: {
    color: "#B3B3B3",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 6,
  },
});
