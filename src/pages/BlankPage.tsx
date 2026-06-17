import React, { useEffect, useMemo, useState } from 'react';
import { Card, Col, Progress, Row, Statistic, Table, Tag, Typography } from 'antd';

const BlankPage: React.FC<{ seconds: number }> = ({ seconds }) => {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time <= 0) return;
    const timer = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [time]);

  const tableData = useMemo(
    () => [
      { key: '1', name: '采购审批', owner: '采购部', duration: '1.8h', status: 'running' },
      { key: '2', name: '请假审批', owner: '人事部', duration: '42m', status: 'done' },
      { key: '3', name: '报销审批', owner: '财务部', duration: '2.4h', status: 'warning' },
    ],
    []
  );

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 20 }}>
      <Typography.Title level={2}>流程数据看板</Typography.Title>
      <Typography.Paragraph type="secondary">
        展示审批数量、通过率、平均耗时和节点效率等核心指标，模拟管理端数据分析场景。自动刷新倒计时：{time} 秒
      </Typography.Paragraph>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="本周审批任务" value={128} suffix="件" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="平均审批耗时" value={1.8} suffix="小时" precision={1} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="审批通过率" value={92.6} suffix="%" precision={1} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} md={12}>
          <Card title="节点效率">
            <Progress percent={78} status="active" />
            <Progress percent={64} strokeColor="#52c41a" />
            <Progress percent={38} strokeColor="#faad14" />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="流程状态分布">
            <Progress type="circle" percent={72} />
            <Progress type="circle" percent={18} strokeColor="#faad14" style={{ marginLeft: 24 }} />
            <Progress type="circle" percent={10} strokeColor="#ff4d4f" style={{ marginLeft: 24 }} />
          </Card>
        </Col>
      </Row>

      <Table
        pagination={false}
        dataSource={tableData}
        columns={[
          { title: '流程名称', dataIndex: 'name' },
          { title: '负责部门', dataIndex: 'owner' },
          { title: '平均耗时', dataIndex: 'duration' },
          {
            title: '状态',
            dataIndex: 'status',
            render: (status) => {
              const map = {
                running: <Tag color="processing">运行中</Tag>,
                done: <Tag color="success">已完成</Tag>,
                warning: <Tag color="warning">需关注</Tag>,
              };
              return map[status as keyof typeof map];
            },
          },
        ]}
      />
    </div>
  );
};

export default BlankPage;
