# Trang 1 — LLM, Token, Embedding

## What is an LLM?

LLM stands for Large Language Model. It is a type of AI model trained on a huge amount of text data to understand and generate human-like text. These models learn patterns in language and can perform tasks such as answering questions, summarizing, translating, writing code, etc. Familiar examples are OpenAI's GPT, Anthropic's Claude, and Google's Gemini families.

## What is an embedding?

An embedding is a numerical representation of text (or other data) in a continuous vector space. It helps the model understand semantic meaning. For example, the words "king" and "queen" will have vectors close to each other. The processing flow goes from raw text through Tokenization (converting text into tokens) and then to Embedding (converting tokens into vectors).

# Trang 2 — Transformer and Self-Attention

## What is a Transformer?

The Transformer is a deep learning model architecture introduced in the paper "Attention Is All You Need" by Vaswani et al., 2017. It relies entirely on the attention mechanism, uses no RNN or CNN, and is very effective for sequence-to-sequence tasks such as language modeling, translation, summarization, etc. Its main components include Multi-Head Attention, Feed-Forward Network, Add & Norm (Residual + LayerNorm), and Positional Encoding.

## Why has the Transformer almost completely replaced RNN/LSTM for LLMs?

The Transformer replaced RNN/LSTM because: it uses self-attention, which captures long-range dependencies better; it processes tokens in parallel, making training much faster on large datasets; it handles long sequences more efficiently; and it has better scalability and performance at large scale. The Transformer enabled training much larger models such as BERT, GPT, T5, and PaLM — the models powering modern LLMs.

## What is self-attention?

Self-attention is a mechanism that allows a token in a sequence to attend to all other tokens in the sequence to compute its representation. It helps the model understand the context and the relationships between all the words, regardless of the distance between them.

## What are Query, Key, and Value in attention?

In attention, each token is transformed into three vectors: Query (Q) — what the token is looking for; Key (K) — what information the token contains (used for matching); Value (V) — the actual information to be aggregated. How it works: a token's Q is matched against the K of all tokens, similarity scores are computed (Q · K^T), the scores go through softmax to produce attention weights, and the weights are used to take a weighted sum of V.

# Trang 3 — Multi-Head Attention, Positional Encoding, Transformer Variants

## What is multi-head attention?

Multi-head attention runs multiple self-attention operations in parallel with different learned projections. This allows the model to focus on different parts of the input and capture different types of relationships at the same time — each head looks at the sequence from a different perspective, and combined they provide a richer understanding. The processing flow is: Input → Head 1, Head 2, …, Head h → Concatenate → Linear → Output, and it improves the model's ability to understand complex patterns and dependencies.

## What is positional encoding?

Positional encoding is a way of adding information about the position of tokens in the sequence, because the Transformer has no inherent notion of order like an RNN. It is added to the input embeddings. Two common methods are Sinusoidal positional encoding (fixed) and Learned positional encoding (trainable).

## What is the difference between encoder-only, decoder-only, and encoder-decoder Transformers?

Encoder-Only is used for understanding tasks such as classification, NER, search, and embeddings — for example BERT, following the flow Input → Encoder → Output (Representation), meaning BERT reads the whole sentence. Decoder-Only is used for text generation tasks, generating one token at a time — for example GPT, following the flow Input → Decoder → Output (Generated Text), meaning GPT writes one word at a time. Encoder-Decoder is used for sequence-to-sequence tasks such as translation and summarization — for example T5 does both, following the flow Input → Encoder → Decoder → Output. The main difference lies in where attention is applied and how the model uses context to produce the output.

# Trang 4 — Context Window

## What is a context window?

The context window is the maximum number of tokens an LLM can consider at one time (including both the input and the generated tokens). It determines how much text the model can "see" at a given moment. For example, a model with an 8K context window can process at most 8,192 tokens in a single request, and a larger context window allows the model to process longer documents and maintain more history in a conversation.

## What happens when the input exceeds the context window?

If the input is longer than the model's context window: the model cannot process the excess, and what happens depends on the system. Many LLM APIs reject the request and return an error. Some applications or model runtimes silently truncate the input, usually the oldest part; important information may then be lost, leading to misunderstanding or inaccurate answers. The solution is to use techniques such as chunking, summarization, or Retrieval-Augmented Generation (RAG) to handle long inputs.

# Trang 5 — Residual Connections and Softmax

## What are residual connections?

Residual connections (or skip connections) allow the input of a layer (or a block of layers) to be added to its output, following the formula Output = F(x) + x, where F(x) is the output of the layers and x is the input. They help train very deep models by reducing the vanishing gradient problem and improving information flow, making it easier to train deeper networks and usually resulting in better performance.

## What is the softmax function?

Softmax converts a vector of real numbers (logits) into a probability distribution, where all probabilities lie between 0 and 1 and sum to 1, following the formula softmax(zi) = e^zi / Σj e^zj. Softmax amplifies large values and diminishes small ones, turning scores (logits) into probabilities. In LLMs, softmax is applied over the entire vocabulary to convert logits into probabilities for the next token.

# Trang 6 — How LLMs Generate Tokens and Pretraining

## How does an LLM generate the next token?

LLMs generate text one token at a time in an autoregressive manner — they predict the next token based only on the previous tokens. The steps: (1) take the input prompt and tokenize it; (2) the model processes the tokens and produces logits for the next token; (3) apply softmax to get probabilities over the entire vocabulary; (4) select the next token (for example using greedy, top-k, or top-p sampling); (5) append the selected token to the sequence; (6) repeat steps 2–5 until a stopping condition is reached (for example the `<eos>` token or the maximum length).

## What is pretraining?

Pretraining is the initial phase in which the model is trained on a large amount of unlabeled text data to learn general language patterns and representations. The objective is usually to predict the next token (causal language modeling) or to fill in missing tokens (masked language modeling): the GPT family uses causal language modeling, while BERT uses masked language modeling. The goal is to learn a broad understanding of language, facts, syntax, semantics, and world knowledge — for instance, OpenAI's GPT-3 was pretrained on data from websites, books, and Wikipedia, with Common Crawl alone filtered from about 45 TB of raw text down to about 570 GB.

# Trang 7 — Dropout

## What is dropout?

Dropout is a regularization technique in which, during training, random neurons are "dropped out" (set to 0) with probability p. This prevents co-adaptation between neurons and reduces overfitting. Dropout is only used during training — at inference, all neurons are used with scaled weights — and the dropout rate p is typically between 0.1 and 0.5, so don't forget to turn off dropout at inference.

# Trang 8 — Transfer Learning

## What is transfer learning?

Transfer learning is a technique in which a model that has learned on one task (the source task) is reused as a starting point for another task (the target task). How to do it: use a pre-trained model (for example trained on ImageNet), remove the final layer(s) of that model, add new layer(s) for your specific task, then fine-tune the model on your own dataset. The benefits are saving time, needing less data, better performance, and reduced compute; transfer learning is widely used in NLP (for example BERT), CV (for example ResNet), and speech models, because it leverages knowledge learned from large datasets.
