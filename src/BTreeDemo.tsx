import React, { useState } from 'react';
import { BTree } from './BTree';
import TreeVisualizer from './TreeVisualizer';
import { Plus, Minus, Search } from 'lucide-react';

const BTreeDemo: React.FC = () => {
  const [degree, setDegree] = useState(3);
  const [btree, setBtree] = useState(() => new BTree(3));
  const [insertValue, setInsertValue] = useState('');
  const [deleteValue, setDeleteValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [searchResult, setSearchResult] = useState<boolean | null>(null);
  const [treeStructure, setTreeStructure] = useState(() => btree.getTreeStructure());

  const updateTree = () => {
    setTreeStructure(btree.getTreeStructure());
  };

  const handleDegreeChange = (newDegree: number) => {
    if (newDegree >= 2) {
      setDegree(newDegree);
      const newBTree = new BTree(newDegree);
      setBtree(newBTree);
      setTreeStructure(newBTree.getTreeStructure());
      setSearchResult(null);
    }
  };

  const handleInsert = () => {
    const value = parseInt(insertValue);
    if (!isNaN(value)) {
      btree.insert(value);
      updateTree();
      setInsertValue('');
    }
  };

  const handleDelete = () => {
    const value = parseInt(deleteValue);
    if (!isNaN(value)) {
      btree.delete(value);
      updateTree();
      setDeleteValue('');
    }
  };

  const handleSearch = () => {
    const value = parseInt(searchValue);
    if (!isNaN(value)) {
      const found = btree.search(value);
      setSearchResult(found);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Simple B-Tree</h1>
          <p className="text-gray-600">Minimum degree: {degree} (each node can have {degree-1}-{2*degree-1} keys)</p>
          <p className="text-sm text-gray-500 mt-2">Made by Aayush Subedi (080BCT005)</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Degree (must be ≥ 2):
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="2"
                value={degree}
                onChange={(e) => handleDegreeChange(parseInt(e.target.value) || 2)}
                className="w-20 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-500">
                (Creates a new empty tree)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Insert value"
                value={insertValue}
                onChange={(e) => setInsertValue(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && handleInsert()}
              />
              <button
                onClick={handleInsert}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-1"
              >
                <Plus size={16} />
                Insert
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Delete value"
                value={deleteValue}
                onChange={(e) => setDeleteValue(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && handleDelete()}
              />
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 flex items-center gap-1"
              >
                <Minus size={16} />
                Delete
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Search value"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-1"
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </div>

          {searchResult !== null && (
            <div className={`px-3 py-1 rounded text-sm ${
              searchResult ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {searchResult ? `Found ${searchValue}` : `${searchValue} not found`}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-center">Tree Structure</h2>
          {treeStructure.keys.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Tree is empty. Insert some values to see the structure.</p>
          ) : (
            <TreeVisualizer tree={treeStructure} />
          )}
        </div>
      </div>
    </div>
  );
};

export default BTreeDemo;