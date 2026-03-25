// Word文档导出工具
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  WidthType,
  Table,
  TableRow,
  TableCell
} from 'docx';
import { saveAs } from 'file-saver';
import { OutlineSection, Requirement } from '../types';

/**
 * 导出标书为Word文档
 */
export const exportBidToWord = async (
  projectName: string,
  sections: OutlineSection[],
  requirements: Requirement[],
  companyName: string = '某某科技有限公司'
): Promise<void> => {
  try {
    // 构建文档内容
    const children: Paragraph[] = [];

    // 1. 添加封面标题
    children.push(
      new Paragraph({
        text: projectName,
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
        spacing: { before: 7200, after: 400 }
      })
    );

    children.push(
      new Paragraph({
        text: '技术投标文件',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 400 }
      })
    );

    // 添加空行
    children.push(new Paragraph({ text: '' }));
    children.push(new Paragraph({ text: '' }));
    children.push(new Paragraph({ text: '' }));

    // 投标单位信息
    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: '投 标 单 位：', bold: true }),
          new TextRun({ text: companyName })
        ],
        spacing: { before: 200, after: 200 }
      })
    );

    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: '投 标 日 期：', bold: true }),
          new TextRun({ text: new Date().toLocaleDateString('zh-CN') })
        ],
        spacing: { after: 200 }
      })
    );

    // 添加分页符
    children.push(
      new Paragraph({
        children: [],
        pageBreakBefore: true
      })
    );

    // 2. 添加目录标题
    children.push(
      new Paragraph({
        text: '目 录',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 400 }
      })
    );

    // 生成目录
    sections.forEach((section, index) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${section.number}  ${section.title}`, font: '宋体' })
          ],
          indent: { left: 1440 },
          spacing: { before: 120, after: 120 }
        })
      );
    });

    // 添加分页符
    children.push(
      new Paragraph({
        children: [],
        pageBreakBefore: true
      })
    );

    // 3. 添加需求分析章节
    children.push(
      new Paragraph({
        text: '第一章 需求分析',
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 300 }
      })
    );

    // 需求汇总表
    children.push(
      new Paragraph({
        text: '1.1 招标文件需求汇总',
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 240 }
      })
    );

    // 创建需求表格
    const requirementTableRows: TableRow[] = [
      // 表头
      new TableRow({
        children: [
          new TableCell({
            children: [new Paragraph({
              text: '序号',
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ bold: true })]
            })]
          }),
          new TableCell({
            children: [new Paragraph({
              text: '需求类别',
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ bold: true })]
            })]
          }),
          new TableCell({
            children: [new Paragraph({
              text: '需求名称',
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ bold: true })]
            })]
          }),
          new TableCell({
            children: [new Paragraph({
              text: '优先级',
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ bold: true })]
            })]
          })
        ]
      })
    ];

    // 添加需求数据行
    requirements.forEach((req, index) => {
      const priorityText = req.priority === 'must' ? '必须' : req.priority === 'should' ? '应该' : '可选';
      requirementTableRows.push(
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ text: String(index + 1), alignment: AlignmentType.CENTER })]
            }),
            new TableCell({
              children: [new Paragraph({ text: req.category })]
            }),
            new TableCell({
              children: [new Paragraph({ text: req.title })]
            }),
            new TableCell({
              children: [new Paragraph({ text: priorityText, alignment: AlignmentType.CENTER })]
            })
          ]
        })
      );
    });

    // 添加需求表格
    children.push(
      new Paragraph({
        children: [new Table({ rows: requirementTableRows, width: { size: 100, type: WidthType.PERCENTAGE } })]
      })
    );

    // 添加分页符
    children.push(
      new Paragraph({
        children: [],
        pageBreakBefore: true
      })
    );

    // 4. 添加各章节内容
    sections.forEach((section, index) => {
      // 章节标题
      children.push(
        new Paragraph({
          text: `第${section.number === '1' ? '' : ''}${getChineseNumber(parseInt(section.number))}章  ${section.title}`,
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 300 }
        })
      );

      // 如果有内容，解析并添加
      if (section.content) {
        const contentParagraphs = parseContentToParagraphs(section.content);
        contentParagraphs.forEach(p => {
          children.push(p);
        });
      }

      // 如果不是最后一个章节，添加分页符
      if (index < sections.length - 1) {
        children.push(
          new Paragraph({
            children: [],
            pageBreakBefore: true
          })
        );
      }
    });

    // 创建文档
    const doc = new Document({
      sections: [{
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
          }
        },
        children: children
      }]
    });

    // 生成并下载
    const blob = await Packer.toBlob(doc);
    const fileName = `${projectName}_技术投标文件.docx`;
    saveAs(blob, fileName);

    console.log('Word文档导出成功:', fileName);
  } catch (error) {
    console.error('导出Word文档失败:', error);
    throw error;
  }
};

/**
 * 解析内容文本为段落数组
 */
const parseContentToParagraphs = (content: string): Paragraph[] => {
  const paragraphs: Paragraph[] = [];
  const lines = content.split('\n');

  lines.forEach(line => {
    const trimmedLine = line.trim();

    if (!trimmedLine) {
      paragraphs.push(new Paragraph({ text: '' }));
      return;
    }

    // 检测标题级别
    if (trimmedLine.startsWith('### ')) {
      // 三级标题
      paragraphs.push(
        new Paragraph({
          text: trimmedLine.replace('### ', ''),
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 240, after: 120 }
        })
      );
    } else if (trimmedLine.startsWith('## ')) {
      // 二级标题
      paragraphs.push(
        new Paragraph({
          text: trimmedLine.replace('## ', ''),
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 }
        })
      );
    } else if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
      // 粗体文本
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmedLine.replace(/\*\*/g, ''),
              bold: true
            })
          ],
          spacing: { before: 120, after: 120 }
        })
      );
    } else if (trimmedLine.startsWith('- ')) {
      // 无序列表
      paragraphs.push(
        new Paragraph({
          text: trimmedLine.replace('- ', ''),
          bullet: { level: 0 },
          indent: { left: 720 },
          spacing: { before: 60, after: 60 }
        })
      );
    } else if (/^\d+\.\s/.test(trimmedLine)) {
      // 有序列表
      paragraphs.push(
        new Paragraph({
          text: trimmedLine.replace(/^\d+\.\s/, ''),
          numbering: {
            reference: 'default-numbering',
            level: 0
          },
          indent: { left: 720 },
          spacing: { before: 60, after: 60 }
        })
      );
    } else if (trimmedLine.startsWith('|')) {
      // 表格行 - 简化处理，跳过
      return;
    } else {
      // 普通段落
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmedLine,
              font: '宋体',
              size: 21 // 10.5pt
            })
          ],
          alignment: AlignmentType.JUSTIFIED,
          spacing: {
            line: 360, // 1.5倍行距
            before: 60,
            after: 60
          }
        })
      );
    }
  });

  return paragraphs;
};

/**
 * 数字转换为中文数字
 */
const getChineseNumber = (num: number): string => {
  const chineseNumbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  if (num <= 10) {
    return chineseNumbers[num];
  }
  return String(num);
};

export default {
  exportBidToWord
};
