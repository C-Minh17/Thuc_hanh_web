import React, { useState } from "react";
import { Button, Card, List, Typography, Row, Col } from "antd";

type Choice = "Kéo" | "Búa" | "Bao";

interface HistoryItem {
  player: Choice;
  computer: Choice;
  result: string;
}

const choices: Choice[] = ["Kéo", "Búa", "Bao"];


const RockPaperScissors = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [result, setResult] = useState<string>("");

  const getResult = (player: Choice, computer: Choice) => {
    if (player === computer) return "Hòa";

    if (
      (player === "Kéo" && computer === "Bao") ||
      (player === "Búa" && computer === "Kéo") ||
      (player === "Bao" && computer === "Búa")
    ) {
      return "Thắng";
    }

    return "Thua";
  };

  const playGame = (playerChoice: Choice) => {
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    const gameResult = getResult(playerChoice, computerChoice);

    setResult(
      `Bạn chọn ${playerChoice} | Máy chọn ${computerChoice} → ${gameResult}`
    );

    setHistory([
      { player: playerChoice, computer: computerChoice, result: gameResult },
      ...history,
    ]);
  };

  return (
    <Card title="Trò chơi Oẳn Tù Tì" style={{ maxWidth: 500, margin: "auto" }}>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        {choices.map((item) => (
          <Col key={item}>
            <Button type="primary" onClick={() => playGame(item)}>
              {item}
            </Button>
          </Col>
        ))}
      </Row>

      {result && (
        <Typography.Text strong style={{ display: "block", marginBottom: 16 }}>
          {result}
        </Typography.Text>
      )}

      <List
        header="Lịch sử trận đấu"
        bordered
        dataSource={history}
        renderItem={(item, index) => (
          <List.Item>
            {index + 1}. Bạn: {item.player} | Máy: {item.computer} → {item.result}
          </List.Item>
        )}
      />
    </Card>
  );
};

export default RockPaperScissors;