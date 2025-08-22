import { useState, useEffect } from "react";
import { MentionsInput, Mention } from "react-mentions";
import api from "../../services/api";
import { debounce } from "../../utils/debounce";
import  Button from "../common/Button";
import { getUserId } from "../../utils/auth";

interface MentionUser {
  id: string;
  display: string;
}

interface MessageInputProps {
  onSend: (message: {
    content: string;
    tags: string[];
    userId: string;
  }) => void;
}

const MessageInput = ({ onSend }: MessageInputProps) => {
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState<MentionUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = debounce(async () => {
      try {
        const res = await api.get("/users");
        console.log("Users fetched:", res.data);
        setUsers(
          res.data.map((user: { _id: string; name: string }) => {
            console.log("Mapping user:", user);
            return { id: user._id, display: user.name || "Unknown" };
          })
        );
      } catch (error: any) {
        console.error("Failed to fetch users:", error);
        setError("Failed to load users for mentions");
      } finally {
        setIsLoading(false);
      }
    }, 300);
    fetchUsers();
  }, []);

  const handleSend = () => {
    if (message.trim()) {
      const tags =
        message
          .match(/@\[.*?\]\((.*?)\)/g)
          ?.map((tag) => tag.match(/@\[.*?\]\((.*?)\)/)![1]) || [];
      console.log("Sending message:", {
        content: message,
        tags,
        userId: getUserId() || "",
      });
      onSend({ content: message, tags, userId: getUserId() || "" });
      setMessage("");
    }
  };

  // Define displayTransform to format mentions
  const displayTransform = (id: string, display: string) => {
    return `@${display}`;
  };

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return (
      <div className="text-red-500">
        {error}. Please try again or type a message without mentions.
        <div className="flex gap-2 mt-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="input"
            placeholder="Type a message"
          />
          <Button onClick={handleSend}>Send</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 mt-2">
      <MentionsInput
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="input"
        placeholder="Type a message, use @ to tag users"
      >
        <Mention
          trigger="@"
          data={users}
          markup="@[__display__](__id__)"
          displayTransform={displayTransform} // Add this
        />
      </MentionsInput>
      <Button onClick={handleSend}>Send</Button>
    </div>
  );
};

export default MessageInput;
