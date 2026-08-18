import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function ProductScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.topo}>Produto</Text>

      <Image
        source={{uri: "https://tse2.mm.bing.net/th/id/OIP.dhpgp5Bd0izlr1VHI31EFwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"}}
        style={styles.imagem}
      />

      <View style={styles.conteudo}>
        <Text style={styles.nome}>
          Monstera Deliciosa
        </Text>

        <Text style={styles.preco}>
          R$ 89,90
        </Text>

        <Text style={styles.tituloSecao}>
          Sobre a planta
        </Text>

        <Text style={styles.descricao}>
          A Monstera Deliciosa é uma planta tropical
          conhecida por suas folhas grandes e marcantes.
          É uma ótima opção para trazer mais vida e beleza
          para ambientes internos.
        </Text>

        <Text style={styles.tituloSecao}>
          Quantidade disponível
        </Text>

        <Text style={styles.descricao}>
          10 unidades
        </Text>

        <TouchableOpacity style={styles.botao}>
          <Text style={styles.textoBotao}>
            Adicionar ao carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff"
  },

  topo: {
    fontSize: 18,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#dddddd"
  },

  imagem: {
    width: "100%",
    height: 350,
    resizeMode: "cover"
  },

  conteudo: {
    padding: 22
  },

  nome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4f6f1f",
    marginBottom: 8
  },

  preco: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4f6f1f",
    marginBottom: 28
  },

  tituloSecao: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10
  },

  descricao: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555555"
  },

  botao: {
    backgroundColor: "#526f20",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30
  },

  textoBotao: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold"
  }
});