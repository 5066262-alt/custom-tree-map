import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// .env.localに書いたURLと鍵をNext.jsに読み込ませます
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Supabaseと通信するためのクライアント（窓口）を作成
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Tree {
  id?: number;
  name: string;
  lat: number;
  lng: number;
  created_at?: string;
}

export const useTrees = () => {
  const [trees, setTrees] = useState<Tree[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // 1. Supabaseから登録済みのツリーデータを全部引っ張ってくる関数
  const fetchTrees = async () => {
    console.log("URL:", supabaseUrl);
    console.log("fetchTreesがスタートしました！");
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('trees')
        .select('*');

if (error) throw error;
      // データが空っぽ（nullや空の配列）でも、読み込みを完了させる
      setTrees(data || []);
    } catch (error) {
      console.error('データの取得に失敗しました:', error);
      // エラーが起きても、読み込み中状態（ぐるぐる）は強制終了させる
      setLoading(false);
    } finally {
      // 念のため、ここでも確実にfalse（読み込み完了）にする
      setLoading(false);
    }
  };

  // 2. 地図上でクリックされた場所に新しい木を登録する関数
  const addTree = async (newTree: TreeData) => {
    try {
      // 1. newTree の中から「id」だけを取り除き、残りの項目（dataToSend）を取り出します
      const { id, ...dataToSend } = newTree;

      // 2. id を含まないデータ（Supabaseが自動で数字のidを振ってくれます）を保存します
      const { data, error } = await supabase
        .from('trees')
        .insert([dataToSend]) 
        .select();

      if (error) throw error;
      if (data) {
        // 画面に映っている木のリストにも、新しく追加されたものを合流させる
        setTrees((prev) => [...prev, data[0]]);
      }
    } catch (error) {
      // error の中身を丸ごと詳しく表示させるようにします！
      console.error('データの保存に失敗しました。詳細エラーはこちらです👇');
      console.error(error);
    }
  };

  // アプリが起動したときに、自動的にSupabaseからデータを読み込む
  useEffect(() => {
    fetchTrees();
  }, []);

  return { trees, addTree, loading, refetch: fetchTrees };
};