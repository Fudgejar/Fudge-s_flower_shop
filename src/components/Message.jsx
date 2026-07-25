import { motion } from "framer-motion";
import "../styles/message.css";

/**
 * Message
 * PLACEHOLDER — reveals the personal note attached to the bouquet.
 *
 * Props:
 *  - text: the note content
 *  - signature: optional sign-off name
 */
function Message({ text = "Your note will bloom here.", signature }) {
  return (
    <motion.div
      className="message"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="message__text">{text}</p>
      {signature && <p className="message__signature">— {signature}</p>}
    </motion.div>
  );
}

export default Message;
