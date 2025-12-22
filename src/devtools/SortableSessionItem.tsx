import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Box } from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import SessionItem, { Props as SessionItemProps } from './SessionItem';

interface SortableSessionItemProps extends SessionItemProps {
    id: string;
}

export default function SortableSessionItem(props: SortableSessionItemProps) {
    const { id, ...sessionItemProps } = props;
    
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ 
        id,
        transition: {
            duration: 200,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
        },
    });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        position: 'relative' as const,
        zIndex: isDragging ? 1000 : 'auto',
        cursor: isDragging ? 'grabbing' : 'default',
    };

    return (
        <Box
            ref={setNodeRef}
            style={style}
            sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: isDragging ? 'action.selected' : 'transparent',
                borderRadius: 1,
                '&:hover .drag-handle': {
                    opacity: 1,
                },
            }}
        >
            <Box
                {...attributes}
                {...listeners}
                className="drag-handle"
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'grab',
                    padding: '4px',
                    marginLeft: '4px',
                    opacity: 0.3,
                    transition: 'opacity 0.2s ease',
                    color: 'text.secondary',
                    '&:hover': {
                        opacity: 1,
                    },
                    '&:active': {
                        cursor: 'grabbing',
                    },
                }}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
                <DragIndicatorIcon fontSize="small" />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
                <SessionItem {...sessionItemProps} />
            </Box>
        </Box>
    );
}

