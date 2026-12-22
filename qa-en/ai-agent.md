# Trang 1 — Simple Reflex Agents

## On what principle does a Simple Reflex Agent operate?

A simple reflex agent acts only on its current perception of the environment, applying predefined condition-action rules in "if–then" logic. It responds directly to the immediate situation, without relying on past experience or predicting future outcomes.

## What limitations does a Simple Reflex Agent have regarding memory and models?

This type of agent does not remember previous states or stored information, and it maintains no internal model of the environment. It therefore works best in fully observable, predictable environments — for example, a traffic-light system that cycles through its signals at fixed time intervals.

# Trang 2 — Model-Based Reflex Agents

## How does a Model-Based Reflex Agent differ from a Simple Reflex Agent?

The core difference is that a model-based agent maintains an internal model of the environment, including the state and an understanding of how the world changes and what its actions cause. Thanks to this internal memory, it can handle situations where information is incomplete and infer the missing details from partial observations.

## Why is a robot vacuum an example of a Model-Based Reflex Agent?

A robot vacuum maps the rooms itself and remembers which areas it has already cleaned — that is, it maintains an internal state of the environment instead of merely reacting to the current sensors. With this stored context, it makes better decisions, such as avoiding re-cleaning areas that are already clean.

# Trang 3 — Goal-Based Agents

## How does a Goal-Based Agent choose its actions?

A goal-based agent focuses on a specific goal and evaluates how each choice helps achieve that goal, even asking itself "what if I do action A." It uses search and planning techniques to find a suitable sequence of actions, rather than merely reacting to the current situation.

## How does a Goal-Based Agent factor the future into its decisions?

Before deciding, this type of agent plans ahead and considers the possible outcomes and consequences in the future, while exploring many different directions to reach the desired result. For example, logistics routing agents find the optimal delivery route based on factors such as distance and time.

# Trang 4 — Utility-Based Agents

## What is the utility function in a Utility-Based Agent used for?

The utility function measures the overall "value" or level of satisfaction of an outcome. A utility-based agent doesn't stop at merely achieving the goal; it evaluates how beneficial each action is using this function, allowing it to choose the best option when facing trade-offs or uncertainty.

## How does a Utility-Based Agent make decisions in an uncertain environment?

It chooses actions based on expected utility or reward, and optimizes its choices within the given constraints. For example, an investment portfolio management agent evaluates each investment based on factors such as risk, return, and diversification.

# Trang 5 — Learning Agents

## How does a Learning Agent improve its behavior?

A Learning Agent improves its behavior over time thanks to feedback from previous actions: the Critic component evaluates against the Performance Standard and gives feedback to the Learning element, which modifies the Performance element so it makes better decisions. In addition, the Problem Generator proposes experiments and learning goals, helping the agent create new knowledge instead of relying only on fixed rules — for example, a customer-service chatbot that improves its accuracy by learning from previous interactions.

# Trang 6 — Multi-Agent Systems

## What is a Multi-Agent System, and how do the agents in it interact?

A Multi-Agent System (MAS) consists of many autonomous agents interacting with each other in a shared environment, where they can be cooperative, competitive, or a mix of both depending on the situation. Decision-making is distributed among the agents without a central controller, and the system keeps operating stably even if some agents fail or stop working, like a warehouse system with many robots coordinating.

# Trang 7 — Hierarchical Agents

## How does a Hierarchical Agent organize decision-making?

A hierarchical agent organizes decision-making in layers: the upper layer focuses on planning and coordination, while the lower layer directly executes actions. This structure separates strategy from operational details, breaking tasks down into clear levels of control and responsibility, which helps manage complex tasks — for example, a drone delivery system, where managing the whole fleet sits at the upper layer while navigating each individual drone sits at the lower layer.
