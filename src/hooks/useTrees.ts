'use client';

import { useState, useEffect } from 'react';
import { TreeData } from '../types';
import { SAMPLE_TREES } from '../data/sampleTrees';

const STORAGE_KEY = 'custom_tree_map_data';

export function useTrees() {
  const [trees, setTrees] = useState<TreeData[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 初回ロード時にLocalStorageからデータを取得
  useEffect(() => {
    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setTrees(JSON.parse(stored));
        } else {
          setTrees(SAMPLE_TREES);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_TREES));
        }
      } catch (error) {
        console.error('Failed to load tree data:', error);
        setTrees(SAMPLE_TREES);
      } finally {
        setIsLoaded(true);
      }
    };
    
    loadData();
  }, []);

  // データの保存（追加・更新）
  const saveTree = (newTree: TreeData) => {
    setTrees(prev => {
      const existingIndex = prev.findIndex(t => t.id === newTree.id);
      let updated;
      
      if (existingIndex >= 0) {
        // 更新
        updated = [...prev];
        updated[existingIndex] = newTree;
      } else {
        // 新規追加
        updated = [...prev, newTree];
      }
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save to localStorage (maybe quota exceeded):', e);
        alert('保存に失敗しました。容量制限を超えた可能性があります。');
      }
      
      return updated;
    });
  };

  // データの削除
  const deleteTree = (id: string) => {
    setTrees(prev => {
      const updated = prev.filter(t => t.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return {
    trees,
    isLoaded,
    saveTree,
    deleteTree
  };
}
