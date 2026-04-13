/**
 * Skenario Pengujian Komponen ThreadList
 *
 * - menampilkan pesan kosong saat daftar thread tidak tersedia.
 * - menampilkan item thread saat data thread tersedia.
 */

import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ThreadList from '../threads/ThreadList';

jest.mock('../threads/ThreadItem', () => function MockThreadItem() {
  return <div>Mock Thread Item</div>;
});

describe('ThreadList component', () => {
  test('should render empty message when threads are empty', () => {
    render(
      <ThreadList
        threads={[]}
        users={{}}
        currentUserId={null}
        onVote={jest.fn()}
      />,
    );

    expect(screen.getByText(/Belum ada thread pada kategori ini/i)).toBeInTheDocument();
  });

  test('should render thread item when threads exist', () => {
    const threads = [
      {
        id: 'thread-1',
        ownerId: 'user-1',
        title: 'Thread Testing',
        body: 'Ini body testing thread',
        category: 'General',
        createdAt: '2024-01-01T00:00:00.000Z',
        totalComments: 2,
        upVotesBy: [],
        downVotesBy: [],
      },
    ];

    const users = {
      'user-1': {
        id: 'user-1',
        name: 'User One',
        avatar: 'https://avatar-1',
      },
    };

    render(
      <MemoryRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <ThreadList
          threads={threads}
          users={users}
          currentUserId={null}
          onVote={jest.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Mock Thread Item/i)).toBeInTheDocument();
  });
});
