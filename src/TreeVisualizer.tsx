import React from 'react';

interface TreeNode {
  keys: number[];
  isLeaf: boolean;
  children: TreeNode[];
}

interface TreeVisualizerProps {
  tree: TreeNode;
}

const TreeVisualizer: React.FC<TreeVisualizerProps> = ({ tree }) => {
  const renderNode = (node: TreeNode, level: number = 0, isRoot: boolean = false): React.ReactNode => {
    if (!node || !node.keys || node.keys.length === 0) {
      return null;
    }

    const hasChildren = !node.isLeaf && node.children && node.children.length > 0;

    return (
      <div key={`${level}-${node.keys.join('-')}`} className="flex flex-col items-center">
        {/* Node container */}
        <div className="flex flex-col items-center">
          {/* Root label */}
          {isRoot && (
            <div className="text-xs text-gray-500 mb-1 font-medium">ROOT</div>
          )}
          
          {/* Node box */}
          <div className="border-2 border-gray-600 bg-white rounded px-4 py-2 shadow-sm">
            {node.keys.map((key, index) => (
              <span key={index} className="mx-1 font-mono text-sm font-medium">
                {key}
                {index < node.keys.length - 1 && ' | '}
              </span>
            ))}
          </div>
        </div>
        
        {/* Children section */}
        {hasChildren && (
          <div className="flex flex-col items-center mt-4">
            {/* Vertical line from parent */}
            <div className="w-px h-8 bg-gray-600"></div>
            
            {/* Horizontal line connecting all children */}
            <div className="relative">
              <div className="h-px bg-gray-600" style={{ width: `${(node.children.length - 1) * 160 + 40}px` }}></div>
              
              {/* Children nodes */}
              <div className="flex" style={{ gap: '120px', marginTop: '8px' }}>
                {node.children.map((child, index) => (
                  <div key={index} className="flex flex-col items-center">
                    {/* Vertical line to child */}
                    <div className="w-px h-8 bg-gray-600"></div>
                    {/* Child node */}
                    {renderNode(child, level + 1, false)}
                  </div>
                ))}
              </div>
              
              {/* Connection points on horizontal line */}
              {node.children.map((_, index) => (
                <div
                  key={index}
                  className="absolute w-2 h-2 bg-gray-600 rounded-full"
                  style={{
                    top: '-4px',
                    left: `${index * 160 + 16}px`
                  }}
                ></div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto p-8">
      <div className="min-w-fit flex justify-center">
        {renderNode(tree, 0, true)}
      </div>
    </div>
  );
};

export default TreeVisualizer;