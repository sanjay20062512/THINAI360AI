import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { IconSymbol } from "../../components/ui/IconSymbol";

interface Comment {
  id: number;
  name: string;
  text: string;
  date: string;
}

interface ForumPost {
  id: number;
  name: string;
  title: string;
  content: string;
  image?: string;
  date: string;
  likes: number;
  comments: Comment[];
  category: string;
}

const CATEGORIES = ["All", "Pest Control", "Crop Prices", "Government Schemes", "Organic Farming"];

const INITIAL_POSTS: ForumPost[] = [
  {
    id: 1,
    name: "Kumar",
    title: "Best organic pesticide for tomato fruit borer?",
    content:
      "I'm looking for effective organic methods to control fruit borers in my tomato crop. Neem oil is not working well. Any suggestions?",
    date: new Date(Date.now() - 86400000).toLocaleString(), // 1 day ago
    likes: 15,
    comments: [
      {
        id: 101,
        name: "Priya",
        text: "Try using a pheromone trap to catch the male moths. It has worked wonders for me!",
        date: new Date().toLocaleString(),
      },
      {
        id: 102,
        name: "Ravi",
        text: "Bacillus thuringiensis (BT) spray is very effective and safe for organic farming.",
        date: new Date().toLocaleString(),
      },
    ],
    category: "Pest Control",
  },
  {
    id: 2,
    name: "Sanjay", // Changed author to the current user
    title: "My Turmeric harvest in Erode",
    content:
      "The quality was excellent this year due to timely rains. The market price is also looking good. Here is a picture of my harvest!",
    image: "https://i.imgur.com/s4aZfMh.jpg",
    date: new Date(Date.now() - 172800000).toLocaleString(), // 2 days ago
    likes: 28,
    comments: [],
    category: "Crop Prices",
  },
  {
    id: 3,
    name: "Anand",
    title: "How to apply for PM-Kisan scheme?",
    content:
      "I am a small farmer from the Coimbatore district. Can someone guide me on how to apply for the PM-Kisan scheme online? What documents are needed?",
    date: new Date(Date.now() - 259200000).toLocaleString(), // 3 days ago
    likes: 8,
    comments: [
      {
        id: 301,
        name: "Admin",
        text: "You can visit the official pmkisan.gov.in website. You will need your Aadhaar card, land records (Patta/Chitta), and bank passbook.",
        date: new Date().toLocaleString(),
      },
    ],
    category: "Government Schemes",
  },
];

const CURRENT_USER = "Sanjay";

const FarmerForumScreen: React.FC = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const STORAGE_KEY = "@farmerForumPosts_v3";

  const loadPosts = useCallback(async () => {
    try {
      const storedPosts = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedPosts !== null) {
        setPosts(JSON.parse(storedPosts));
      } else {
        setPosts(INITIAL_POSTS);
      }
    } catch {
      Alert.alert("Error", "Failed to load posts.");
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    loadPosts().finally(() => setIsLoading(false));
  }, [loadPosts]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  }, [loadPosts]);

  const handlePost = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    const newPost: ForumPost = {
      id: Date.now(),
      name: CURRENT_USER,
      title: title,
      content: content,
      image,
      date: new Date().toLocaleString(),
      likes: 0,
      comments: [],
      category,
    };

    const updatedPosts = [newPost, ...posts];
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
      setPosts(updatedPosts);
    } catch {
      Alert.alert("Error", "Failed to save post.");
    }

    setTitle("");
    setContent("");
    setImage("");
    Keyboard.dismiss();
  };

  const handleDelete = useCallback(
    (id: number) => {
      Alert.alert(
        "Delete Post",
        "Are you sure you want to permanently delete this post?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            onPress: async () => {
              const postToDelete = posts.find((post) => post.id === id);
              if (postToDelete?.name !== CURRENT_USER) {
                Alert.alert("Permission Denied", "You can only delete your own posts.");
                return;
              }

              const updatedPosts = posts.filter((post) => post.id !== id);
              try {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
                setPosts(updatedPosts);
              } catch {
                Alert.alert("Error", "Failed to delete the post.");
              }
            },
            style: "destructive",
          },
        ]
      );
    },
    [posts]
  );

  const handleLike = useCallback(async (id: number) => {
    setPosts((currentPosts) => {
      const updatedPosts = currentPosts.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      );
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts)).catch(() =>
        console.error("Failed to save like.")
      );
      return updatedPosts;
    });
  }, []);

  const handleComment = useCallback(
    async (id: number, commentName: string, commentText: string) => {
      if (!commentName.trim() || !commentText.trim()) {
        Alert.alert("Missing Information", "Please enter your name and comment.");
        return;
      }

      setPosts((currentPosts) => {
        const newComment: Comment = {
          id: Date.now(),
          name: commentName,
          text: commentText,
          date: new Date().toLocaleString(),
        };
        const updatedPosts = currentPosts.map((post) =>
          post.id === id
            ? { ...post, comments: [newComment, ...post.comments] }
            : post
        );
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts)).catch(() =>
          Alert.alert("Error", "Failed to save comment.")
        );
        return updatedPosts;
      });
    },
    []
  );

  const handleImagePick = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Sorry, we need camera roll permissions to make this work!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const filteredPosts = useMemo(() => {
    if (category === "All") {
      return posts;
    }
    return posts.filter(post => post.category === category);
  }, [posts, category]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          onScrollBeginDrag={Keyboard.dismiss}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <View style={styles.headerContainer}>
            <Text style={styles.header}>🌾 Farmer Forum</Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Share Your Knowledge</Text>
            <Text style={styles.loggedInAsText}>Posting as: {CURRENT_USER}</Text>
            <TextInput
              style={styles.input}
              placeholder="Post Title"
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
              placeholder="What's on your mind? Share tips, ask questions, or post updates..."
              multiline
              value={content}
              onChangeText={setContent}
            />
            <View style={styles.pickerWrap}>
              <Picker selectedValue={category} onValueChange={(v) => setCategory(v)}>
                {CATEGORIES.map(c => <Picker.Item key={c} label={c} value={c} />)}
              </Picker>
            </View>
            <View style={styles.imagePickerContainer}>
              <TouchableOpacity style={styles.imagePickerButton} onPress={handleImagePick}>
                <IconSymbol name="photo.on.rectangle.angled" size={18} color="#2e7d32" />
                <Text style={styles.imagePickerButtonText}>Add Photo</Text>
              </TouchableOpacity>
              {image ? (
                <View style={styles.imagePreviewContainer}>
                  <Image source={{ uri: image }} style={styles.imagePreview} />
                  <TouchableOpacity style={styles.removeImageButton} onPress={() => setImage("")}>
                    <Text style={styles.removeImageButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
            <TouchableOpacity style={styles.postButton} onPress={handlePost}>
              <Text style={styles.postButtonText}>Post 🌱</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.filterContainer}>
            {CATEGORIES.map(c => (
              <TouchableOpacity key={c} style={[styles.filterButton, category === c && styles.activeFilter]} onPress={() => setCategory(c)}>
                <Text style={[styles.filterButtonText, category === c && { color: '#fff' }]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {isLoading ? (
            <ActivityIndicator
              size="large"
              color="#2e7d32"
              style={{ marginTop: 30 }}
            />
          ) : filteredPosts.length === 0 ? (
            <Text style={styles.noPostsText}>
              No posts in this category yet. Be the first to share! 🌱
            </Text>
          ) : (
            filteredPosts.map(post => (
              <PostCard key={post.id} post={post} onLike={handleLike} onDelete={handleDelete} onComment={handleComment} />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const PostCard = ({ post, onLike, onDelete, onComment }) => {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    onLike(post.id);
    setLiked(true);
    setTimeout(() => setLiked(false), 1000);
  };

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{post.name.charAt(0)}</Text>
        </View>
        <View>
          <Text style={styles.postAuthor}>{post.name}</Text>
          <Text style={styles.metaText}>{post.date}</Text>
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{post.category}</Text>
        </View>
      </View>

      <Text style={styles.postTitle}>{post.title}</Text>
      <Text style={styles.postContent}>{post.content}</Text>

      {post.image ? (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      ) : null}

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.likeButton}
          onPress={handleLike}
        >
          <IconSymbol name={liked ? "heart.fill" : "heart"} size={16} color={liked ? "#ef4444" : "#00796b"} />
          <Text style={styles.likeButtonText}>{post.likes} Likes</Text>
        </TouchableOpacity>
        {post.name === CURRENT_USER && (
          <TouchableOpacity onPress={() => onDelete(post.id)}>
            <IconSymbol name="trash.fill" size={18} color="#c62828" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.commentsSection}>
        <Text style={styles.commentsHeader}>Comments 💬</Text>
        <CommentForm postId={post.id} onAddComment={onComment} />
        {post.comments.map((c) => (
          <View key={c.id} style={styles.commentCard}>
            <Text>{c.text}</Text>
            <View style={styles.commentMeta}>
              <Text style={styles.metaText}>
                <Text style={{ fontWeight: '600' }}>{c.name}</Text> • {c.date}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const CommentForm: React.FC<{
  postId: number;
  onAddComment: (
    id: number,
    name: string,
    text: string
  ) => Promise<void>;
}> = ({ postId, onAddComment }) => {
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  const submitComment = () => {
    onAddComment(postId, commentName, commentText).then(() => {
      setCommentName("");
      setCommentText("");
      Keyboard.dismiss();
    });
  };

  return (
    <View style={styles.commentFormContainer}>
      <TextInput
        style={styles.commentInput}
        placeholder="Your Name"
        value={commentName}
        onChangeText={setCommentName}
      />
      <TextInput
        style={styles.commentInput}
        placeholder="Add a comment..."
        value={commentText}
        onChangeText={setCommentText}
      />
      <TouchableOpacity style={styles.commentButton} onPress={submitComment}>
        <Text style={styles.commentButtonText}>Add Comment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f0f7f0" },
  container: { flex: 1 },
  headerContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1b5e20",
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginHorizontal: 16,
  },
  formTitle: { 
    fontSize: 20,
    fontWeight: "600",
    color: "#1b5e20",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#f8fafc',
  },
  loggedInAsText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  imagePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  imagePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#e8f5e9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#a5d6a7',
  },
  imagePickerButtonText: {
    color: '#1b5e20',
    fontWeight: '600',
  },
  imagePreviewContainer: {
    position: 'relative',
  },
  imagePreview: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  postButton: {
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  postButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  noPostsText: { textAlign: "center", color: "#555", marginTop: 20 },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  postTitle: { fontSize: 20, fontWeight: "bold", color: "#1b5e20", paddingHorizontal: 16, marginTop: 8 },
  postContent: { fontSize: 16, color: "#374151", marginTop: 12, lineHeight: 24, paddingHorizontal: 16 },
  postImage: { width: "100%", height: 200, marginTop: 12 },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#a7f3d0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#047857',
    fontSize: 18,
    fontWeight: 'bold',
  },
  postAuthor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  metaText: { fontSize: 12, color: "#6b7280" },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: "#e0f2f1",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  likeButtonText: { color: "#00796b", fontWeight: "600", fontSize: 14 },
  commentsSection: { paddingHorizontal: 16, paddingBottom: 16 },
  commentsHeader: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2e7d32",
    marginBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 16,
    marginTop: 16,
  },
  commentCard: {
    backgroundColor: "#f1f8e9",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  commentMeta: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e8f5e9',
  },
  commentFormContainer: {
    marginBottom: 12,
  },
  commentInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  commentButton: {
    backgroundColor: "#4caf50",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  commentButtonText: { color: "#fff", fontWeight: "bold" },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeFilter: {
    backgroundColor: '#1b5e20',
  },
  filterButtonText: {
    color: '#1b5e20',
    fontWeight: '600',
  },
  categoryBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#e0f2f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#00796b',
    fontWeight: '600',
    fontSize: 12,
  },
  pickerWrap: {
    backgroundColor: "#f8fafc",
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#cbd5e0",
    marginBottom: 8,
  },
});

export default FarmerForumScreen;