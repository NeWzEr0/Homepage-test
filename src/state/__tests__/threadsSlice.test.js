/**
 * Skenario Pengujian Threads Reducer
 *
 * - setActiveCategory harus mengubah kategori filter aktif.
 * - fetchThreadsAndUsers.fulfilled harus menyimpan thread terurut dari terbaru.
 * - applyThreadVoteOptimistic harus memperbarui vote user pada thread terkait.
 */

import threadsReducer, { setActiveCategory } from '../threadsSlice';
import { fetchThreadsAndUsers } from '../thunks';
import { applyThreadVoteOptimistic } from '../voteActions';

describe('threadsReducer', () => {
  test('should handle setActiveCategory action', () => {
    const initialState = {
      items: [],
      status: 'idle',
      activeCategory: 'all',
      error: null,
    };

    const nextState = threadsReducer(initialState, setActiveCategory('react'));

    expect(nextState.activeCategory).toBe('react');
  });

  test('should sort threads by latest date on fetchThreadsAndUsers.fulfilled', () => {
    const initialState = {
      items: [],
      status: 'loading',
      activeCategory: 'all',
      error: null,
    };

    const action = fetchThreadsAndUsers.fulfilled(
      {
        users: [],
        threads: [
          {
            id: 'thread-1',
            createdAt: '2024-01-01T00:00:00.000Z',
            upVotesBy: [],
            downVotesBy: [],
          },
          {
            id: 'thread-2',
            createdAt: '2024-02-01T00:00:00.000Z',
            upVotesBy: [],
            downVotesBy: [],
          },
        ],
      },
      'request-id',
    );

    const nextState = threadsReducer(initialState, action);

    expect(nextState.status).toBe('succeeded');
    expect(nextState.items[0].id).toBe('thread-2');
    expect(nextState.items[1].id).toBe('thread-1');
  });

  test('should apply optimistic thread vote', () => {
    const initialState = {
      items: [
        {
          id: 'thread-1',
          upVotesBy: ['user-a'],
          downVotesBy: ['user-b'],
          createdAt: '2024-02-01T00:00:00.000Z',
        },
      ],
      status: 'idle',
      activeCategory: 'all',
      error: null,
    };

    const action = applyThreadVoteOptimistic({
      threadId: 'thread-1',
      userId: 'user-b',
      voteType: 'up',
    });

    const nextState = threadsReducer(initialState, action);

    expect(nextState.items[0].upVotesBy).toEqual(['user-a', 'user-b']);
    expect(nextState.items[0].downVotesBy).toEqual([]);
  });
});
