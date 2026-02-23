import { useState, useEffect } from 'react';
import { supabase } from './supabase';

// Fetch all approved prompts with their programs, use cases, and author info
export function usePrompts() {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPrompts();
    }, []);

    async function fetchPrompts() {
        try {
            setLoading(true);

            const { data: promptsData, error: promptsError } = await supabase
                .from('prompts')
                .select('*, profiles(full_name, email)')
                .eq('status', 'approved')
                .order('created_at', { ascending: false });

            if (promptsError) throw promptsError;

            if (!promptsData || promptsData.length === 0) {
                setPrompts([]);
                setLoading(false);
                return;
            }

            const promptsWithRelations = await Promise.all(
                promptsData.map(async (prompt) => {
                    const { data: programsData, error: progError } = await supabase
                        .from('prompt_programs')
                        .select('program_id, programs(name)')
                        .eq('prompt_id', prompt.id);

                    if (progError) console.warn('Error fetching programs for prompt', prompt.id, progError);

                    const { data: useCasesData, error: ucError } = await supabase
                        .from('prompt_use_cases')
                        .select('use_case_id, use_cases(name)')
                        .eq('prompt_id', prompt.id);

                    if (ucError) console.warn('Error fetching use cases for prompt', prompt.id, ucError);

                    return {
                        ...prompt,
                        author_name: prompt.profiles?.full_name || prompt.profiles?.email || 'Unknown',
                        programs: programsData?.map(p => p.programs?.name).filter(Boolean) || [],
                        useCases: useCasesData?.map(uc => uc.use_cases?.name).filter(Boolean) || [],
                        hasVideo: !!prompt.video_url
                    };
                })
            );

            setPrompts(promptsWithRelations);
        } catch (err) {
            console.error('Error fetching prompts:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { prompts, loading, error, refetch: fetchPrompts };
}

// Fetch filter options
export function useFilterOptions() {
    const [programs, setPrograms] = useState([]);
    const [useCases, setUseCases] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchOptions() {
            const [programsRes, useCasesRes] = await Promise.all([
                supabase.from('programs').select('*').order('name'),
                supabase.from('use_cases').select('*').order('name')
            ]);

            if (programsRes.error) console.error('Programs fetch error:', programsRes.error);
            if (useCasesRes.error) console.error('Use cases fetch error:', useCasesRes.error);

            setPrograms(programsRes.data || []);
            setUseCases(useCasesRes.data || []);
            setLoading(false);
        }

        fetchOptions();
    }, []);

    return { programs, useCases, loading };
}

// Submit a new prompt
export async function submitPrompt(promptData, profileId) {
    const { data: prompt, error: promptError } = await supabase
        .from('prompts')
        .insert({
            title: promptData.title,
            description: promptData.description,
            prompt_text: promptData.promptText,
            user_type: promptData.userType,
            author_id: profileId,
            video_url: promptData.videoUrl || null,
            status: 'pending'
        })
        .select()
        .single();

    if (promptError) throw promptError;

    if (promptData.programIds?.length > 0) {
        const programRelations = promptData.programIds.map(programId => ({
            prompt_id: prompt.id,
            program_id: programId
        }));

        const { error: programsError } = await supabase
            .from('prompt_programs')
            .insert(programRelations);

        if (programsError) throw programsError;
    }

    if (promptData.useCaseIds?.length > 0) {
        const useCaseRelations = promptData.useCaseIds.map(useCaseId => ({
            prompt_id: prompt.id,
            use_case_id: useCaseId
        }));

        const { error: useCasesError } = await supabase
            .from('prompt_use_cases')
            .insert(useCaseRelations);

        if (useCasesError) throw useCasesError;
    }

    return prompt;
}

// Increment view count
export async function incrementViews(promptId) {
    const { error } = await supabase.rpc('increment_views', { prompt_id: promptId });

    if (error) {
        console.error('Error incrementing views:', error);
    }
}