export default function handler(req, res) {
  const { game } = req.query;

  const reelsMap = {
    classic: ["🍒", "🍋", "🍊", "🍉"],
    fruit: ["🍓", "🍍", "🥭", "🍌"],
    luxury: ["💎", "👑", "🏆", "💰"]
  };

  const reels = reelsMap[game] || reelsMap.classic;
  const result = [
    reels[Math.floor(Math.random() * reels.length)],
    reels[Math.floor(Math.random() * reels.length)],
    reels[Math.floor(Math.random() * reels.length)]
  ];

  const win = result.every((r) => r === result[0]);

  res.status(200).json({ reels: result, win });
}