import React, { useState, useRef, useEffect } from 'react';
import { Button, Input, message, Progress, Tag, Typography, Space } from 'antd';
import { TrophyOutlined, FireOutlined, QuestionCircleOutlined, ReloadOutlined, AimOutlined, RobotOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

type GameStatus = 'playing' | 'won' | 'lost';

interface Guess {
  value: number;
  hint: 'low' | 'high' | 'correct';
}

const GameDoanSo = () => {
  const [target, setTarget] = useState<number>(() => Math.floor(Math.random() * 100) + 1);
  const [inputValue, setInputValue] = useState<string>('');
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [status, setStatus] = useState<GameStatus>('playing');
  const inputRef = useRef<any>(null);
  const MAX_TURNS = 10;

  const remaining = MAX_TURNS - guesses.length;

  useEffect(() => {
    if (status === 'playing') inputRef.current?.focus();
  }, [status, guesses]);

  const handleGuess = () => {
    const num = parseInt(inputValue, 10);
    if (isNaN(num) || num < 1 || num > 100) {
      message.warning('Vui lòng nhập số từ 1 đến 100!');
      return;
    }

    const alreadyGuessed = guesses.some(g => g.value === num);
    if (alreadyGuessed) {
      message.info('Bạn đã đoán số này rồi!');
      return;
    }

    let hint: 'low' | 'high' | 'correct';
    if (num < target) hint = 'low';
    else if (num > target) hint = 'high';
    else hint = 'correct';

    const newGuesses = [...guesses, { value: num, hint }];
    setGuesses(newGuesses);
    setInputValue('');

    if (hint === 'correct') {
      setStatus('won');
    } else if (newGuesses.length >= MAX_TURNS) {
      setStatus('lost');
    }
  };

  const handleRestart = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuesses([]);
    setInputValue('');
    setStatus('playing');
  };

  const lastGuess = guesses[guesses.length - 1];

  const getHintColor = (hint: 'low' | 'high' | 'correct') => {
    if (hint === 'correct') return '#52c41a';
    if (hint === 'low') return '#fa8c16';
    return '#1677ff';
  };

  const getHintLabel = (hint: 'low' | 'high' | 'correct') => {
    if (hint === 'correct') return '✓ Đúng';
    if (hint === 'low') return '↑ Thấp';
    return '↓ Cao';
  };

  const progressPercent = Math.round(((MAX_TURNS - remaining) / MAX_TURNS) * 100);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255,255,255,0.12)',
          padding: '40px 36px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}><AimOutlined spin /></div>
          <Title
            level={2}
            style={{
              color: '#fff',
              margin: 0,
              fontWeight: 800,
              letterSpacing: '-0.5px',
              background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Đoán Số Bí Ẩn
          </Title>
          <Text style={{ fontSize: 14 }}>
            Tìm số ngẫu nhiên từ 1 đến 100
          </Text>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={{ fontSize: 13 }}>
              <FireOutlined style={{ color: '#fa8c16', marginRight: 4 }} />
              Lượt còn lại
            </Text>
            <Text style={{ color: remaining <= 3 ? '#ff4d4f' : '#a78bfa', fontWeight: 700, fontSize: 14 }}>
              {remaining} / {MAX_TURNS}
            </Text>
          </div>
          <Progress
            percent={progressPercent}
            showInfo={false}
            strokeColor={remaining <= 3 ? '#ff4d4f' : { from: '#a78bfa', to: '#60a5fa' }}
            strokeWidth={8}
          />
        </div>

        {status === 'playing' && lastGuess && (
          <div
            style={{
              background: `${getHintColor(lastGuess.hint)}20`,
              border: `1px solid ${getHintColor(lastGuess.hint)}60`,
              borderRadius: 12,
              padding: '12px 16px',
              marginBottom: 24,
              textAlign: 'center',
            }}
          >
            <Text style={{ color: getHintColor(lastGuess.hint), fontWeight: 600, fontSize: 15 }}>
              {lastGuess.hint === 'low'
                ? 'Bạn đoán quá thấp!'
                : lastGuess.hint === 'high'
                  ? 'Bạn đoán quá cao!'
                  : 'Chúc mừng! Bạn đã đoán đúng!'}
            </Text>
          </div>
        )}

        {status === 'won' && (
          <div
            style={{
              background: 'rgba(82,196,26,0.15)',
              border: '1px solid rgba(82,196,26,0.4)',
              borderRadius: 16,
              padding: '24px',
              textAlign: 'center',
              marginBottom: 24,
            }}
          >
            <TrophyOutlined style={{ fontSize: 48, color: '#ffd700', marginBottom: 8, display: 'block' }} />
            <Title level={3} style={{ color: '#52c41a', margin: 0 }}>
              Xuất sắc!
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
              Bạn đã tìm ra số <strong style={{ color: '#ffd700' }}>{target}</strong> trong{' '}
              <strong style={{ color: '#a78bfa' }}>{guesses.length} lần</strong> đoán!
            </Text>
          </div>
        )}

        {status === 'lost' && (
          <div
            style={{
              background: 'rgba(255,77,79,0.15)',
              border: '1px solid rgba(255,77,79,0.4)',
              borderRadius: 16,
              padding: '24px',
              textAlign: 'center',
              marginBottom: 24,
            }}
          >
            <Title level={3} style={{ color: '#ff4d4f', margin: 0 }}>
              Thất bại
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
              Số đúng là <strong style={{ color: '#ffd700', fontSize: 20 }}>{target}</strong>
            </Text>
          </div>
        )}

        {status === 'playing' && (
          <div
            style={{
              display: 'flex',
              gap: 10,
              marginBottom: 24,
            }}
          >
            <Input
              ref={inputRef}
              type="number"
              min={1}
              max={100}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onPressEnter={handleGuess}
              placeholder="Nhập số (1 - 100)"
              size="large"
              style={{
                flex: 1,
                borderRadius: 12,
                fontSize: 16,
              }}
            />
            <Button
              type="primary"
              size="large"
              icon={<QuestionCircleOutlined />}
              onClick={handleGuess}
              style={{
                borderRadius: 12,
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                border: 'none',
                fontWeight: 700,
                padding: '0 20px',
              }}
            >
              Đoán
            </Button>
          </div>
        )}

        {status !== 'playing' && (
          <Button
            block
            size="large"
            icon={<ReloadOutlined />}
            onClick={handleRestart}
            style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
              border: 'none',
              color: '#fff',
              fontWeight: 700,
              fontSize: 16,
              height: 48,
              marginBottom: 24,
              boxShadow: '0 4px 16px rgba(167,139,250,0.4)',
            }}
          >
            Chơi lại
          </Button>
        )}

        {guesses.length > 0 && (
          <div>
            <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, display: 'block', marginBottom: 10, textTransform: 'uppercase' }}>
              Lịch sử đoán
            </Text>
            <Space wrap>
              {guesses.map((g, i) => (
                <Tag
                  key={i}
                  style={{
                    background: `${getHintColor(g.hint)}20`,
                    border: `1px solid ${getHintColor(g.hint)}60`,
                    color: getHintColor(g.hint),
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 13,
                    padding: '2px 10px',
                  }}
                >
                  {g.value} {getHintLabel(g.hint)}
                </Tag>
              ))}
            </Space>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameDoanSo;