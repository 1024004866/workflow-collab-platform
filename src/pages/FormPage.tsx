import React from 'react';
import { Form, Input, Select, DatePicker, Checkbox, Radio, Button, InputNumber, message, Card, Space, Typography, Divider } from 'antd';
import dayjs from 'dayjs';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

interface FormValues {
  processName: string;
  email: string;
  phone: string;
  approvalType: 'purchase' | 'leave' | 'reimburse';
  priority: number;
  department: string;
  approvers: string[];
  startDate: [dayjs.Dayjs, dayjs.Dayjs];
  description: string;
  agreement: boolean;
}

const FormPage: React.FC = () => {
  const [form] = Form.useForm<FormValues>();

  // 自定义校验规则
  const validatePhone = (_: any, value: string) => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!value) {
      return Promise.reject(new Error('请输入手机号'));
    }
    if (!phoneRegex.test(value)) {
      return Promise.reject(new Error('请输入正确的11位手机号'));
    }
    return Promise.resolve();
  };

  const validateProcessName = (_: any, value: string) => {
    if (!value) {
      return Promise.reject(new Error('请输入流程名称'));
    }
    if (value.length < 3) {
      return Promise.reject(new Error('流程名称至少为3个字符'));
    }
    return Promise.resolve();
  };



  const onFinish = (values: FormValues) => {
    console.log('流程配置:', values);
    message.success('流程配置提交成功！');
    form.resetFields();
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('表单错误:', errorInfo);
    message.error('表单提交失败，请检查错误信息');
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <Title level={2}>流程配置表单</Title>
      <Paragraph type="secondary">
        配置流程基础信息、审批人和流转周期，模拟企业审批流程的表单校验场景。
      </Paragraph>

      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{
            approvalType: 'purchase',
            priority: 2,
            department: 'finance',
            approvers: [],
            agreement: false,
          }}
        >
          <Divider orientation="left">流程信息</Divider>
          
          <Space direction="vertical" style={{ width: '100%' }}>
            <Form.Item
              name="processName"
              label="流程名称"
              rules={[{ validator: validateProcessName }]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入流程名称" />
            </Form.Item>

            <Form.Item
              name="email"
              label="申请人邮箱"
              rules={[
                { required: true, message: '请输入邮箱' },
                { type: 'email', message: '请输入正确的邮箱格式' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="请输入申请人邮箱" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="申请人手机号"
              rules={[{ validator: validatePhone }]}
            >
              <Input prefix={<PhoneOutlined />} placeholder="请输入手机号" />
            </Form.Item>

            <Form.Item
              name="approvalType"
              label="流程类型"
              rules={[{ required: true, message: '请选择流程类型' }]}
            >
              <Radio.Group>
                <Radio value="purchase">采购审批</Radio>
                <Radio value="leave">请假审批</Radio>
                <Radio value="reimburse">报销审批</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="priority"
              label="优先级"
              rules={[
                { required: true, message: '请输入优先级' },
                { type: 'number', min: 1, max: 5, message: '优先级必须在1-5之间' },
              ]}
            >
              <InputNumber min={1} max={5} style={{ width: '100%' }} />
            </Form.Item>
          </Space>

          <Divider orientation="left">审批配置</Divider>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Form.Item
              name="department"
              label="发起部门"
              rules={[{ required: true, message: '请选择发起部门' }]}
            >
              <Select placeholder="请选择发起部门">
                <Option value="finance">财务部</Option>
                <Option value="hr">人事部</Option>
                <Option value="purchase">采购部</Option>
                <Option value="tech">技术部</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="approvers"
              label="审批节点"
              rules={[{ required: true, message: '请至少选择一个审批节点' }]}
            >
              <Select mode="multiple" placeholder="请选择审批节点">
                <Option value="leader">直属主管</Option>
                <Option value="finance">财务负责人</Option>
                <Option value="hr">人事负责人</Option>
                <Option value="manager">部门经理</Option>
                <Option value="admin">系统管理员</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="startDate"
              label="流程有效期"
              rules={[{ required: true, message: '请选择日期范围' }]}
            >
              <RangePicker placeholder={['开始日期', '结束日期']} />
            </Form.Item>
          </Space>

          <Divider orientation="left">其他信息</Divider>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Form.Item
              name="description"
              label="流程说明"
              rules={[
                { required: true, message: '请输入流程说明' },
                { min: 10, message: '流程说明至少10个字符' },
              ]}
            >
              <TextArea 
                rows={4} 
                placeholder="请输入流程说明，例如审批场景、节点规则和注意事项"
              />
            </Form.Item>



            <Form.Item
              name="agreement"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value ? Promise.resolve() : Promise.reject(new Error('必须同意用户协议')),
                },
              ]}
            >
              <Checkbox>
                我已确认流程配置符合企业审批规范
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Space style={{ justifyContent: 'center' }}>
                <Button type="primary" htmlType="submit" size="large">
                  提交配置
                </Button>
                <Button onClick={() => form.resetFields()} size="large">
                  重置
                </Button>
              </Space>
            </Form.Item>
          </Space>
        </Form>
      </Card>
    </div>
  );
};

export default FormPage;
